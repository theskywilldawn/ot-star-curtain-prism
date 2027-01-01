# -*- coding: utf-8 -*-
"""
OpenTandem · 星幕真底层直嵌 v3.3.0 主进程补丁模块
- 在 main.cjs 注册特权自定义协议 ot-starcurtain://（bypassCSP + stream + Range 206 流式硬解）
- 双保险 CSP 放行 media-src ot-starcurtain:
- 实时监听 %APPDATA%\\StarCurtain\\config.json / videos.txt / runtime.json 并推送给渲染页
- 严格白名单安全边界：只允许读取 StarCurtain 视频库当前激活的视频文件
"""

SCHEME_MARKER_START = '// OT-STARCURTAIN-UNDERLAY-SCHEME-BEGIN'
SCHEME_MARKER_END = '// OT-STARCURTAIN-UNDERLAY-SCHEME-END'
BODY_MARKER_START = '// OT-STARCURTAIN-UNDERLAY-BEGIN'
BODY_MARKER_END = '// OT-STARCURTAIN-UNDERLAY-END'

SCHEME_SNIPPET = r"""
// OT-STARCURTAIN-UNDERLAY-SCHEME-BEGIN
try {
  if (protocol && typeof protocol.registerSchemesAsPrivileged === 'function') {
    protocol.registerSchemesAsPrivileged([{
      scheme: 'ot-starcurtain',
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        stream: true,
        corsEnabled: true,
        bypassCSP: true,
      },
    }])
  }
} catch (e) { console.warn('[ot-starcurtain] registerSchemesAsPrivileged:', e) }
// OT-STARCURTAIN-UNDERLAY-SCHEME-END
""".strip('\n')

BODY_SNIPPET = r"""
  // OT-STARCURTAIN-UNDERLAY-BEGIN
  {
    const otscAppData = process.env.APPDATA || app.getPath('appData')
    const otscDir = path.join(otscAppData, 'StarCurtain')
    const otscDefaultAssets = 'F:\\AIBootAnimations\\AntigravityBootAnimation\\assets'
    const otscAllowedExt = /\.(mp4|webm|mov|m4v)$/i
    const otscMime = fp => {
      const ext = path.extname(fp || '').toLowerCase()
      if (ext === '.webm') return 'video/webm'
      if (ext === '.mov') return 'video/quicktime'
      return 'video/mp4'
    }

    const otscReadJson = filePath => {
      try {
        if (!fs.existsSync(filePath)) return null
        const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '')
        return JSON.parse(raw)
      } catch { return null }
    }

    const otscResolveVideo = () => {
      let idx = 0
      const files = ['']
      try {
        const listPath = path.join(otscDir, 'videos.txt')
        if (fs.existsSync(listPath)) {
          const lines = fs.readFileSync(listPath, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)
          if (lines.length > 0) {
            const parsed = parseInt(lines[0].trim(), 10)
            if (Number.isFinite(parsed)) idx = parsed
          }
          for (let i = 1; i < lines.length; i++) {
            const ln = lines[i].trim()
            if (ln) files.push(ln)
          }
        }
      } catch {}
      if (idx < 0 || idx >= files.length) idx = 0

      let candidate = ''
      if (idx === 0) {
        const loopSingle = path.join(otscDefaultAssets, 'loop.mp4')
        const loopX2 = path.join(otscDefaultAssets, 'loop-x2.mp4')
        candidate = fs.existsSync(loopSingle) ? loopSingle : (fs.existsSync(loopX2) ? loopX2 : '')
      } else {
        candidate = files[idx] || ''
      }
      if (!candidate || !otscAllowedExt.test(candidate)) return null
      try {
        const st = fs.statSync(candidate)
        if (!st.isFile() || st.size <= 0) return null
        const ver = crypto.createHash('sha1').update(`${candidate}|${st.size}|${Math.trunc(st.mtimeMs)}`).digest('hex').slice(0, 12)
        return { filePath: candidate, size: st.size, mtimeMs: Math.trunc(st.mtimeMs), ver, name: path.basename(candidate) }
      } catch { return null }
    }

    let otscCurrentFile = null
    let otscLastSig = ''

    const otscComputeState = () => {
      const cfg = otscReadJson(path.join(otscDir, 'config.json')) || {}
      const rt = otscReadJson(path.join(otscDir, 'runtime.json')) || {}
      const underlayMode = typeof cfg.underlayMode === 'boolean' ? cfg.underlayMode : true
      const loopBackground = typeof cfg.loopBackground === 'boolean' ? cfg.loopBackground : true
      const rawAlpha = Number(cfg.residualAlpha)
      const alpha = Number.isFinite(rawAlpha) ? Math.max(0, Math.min(1, rawAlpha)) : 0.45
      const rawGlassOpacity = Number(cfg.glassOpacity)
      const glassOpacity = Number.isFinite(rawGlassOpacity) ? Math.max(0, Math.min(1, rawGlassOpacity)) : 0.44
      const rawGlassBlur = Number(cfg.glassBlur)
      const glassBlur = Number.isFinite(rawGlassBlur) ? Math.max(0, Math.min(30, Math.round(rawGlassBlur))) : 10
      const suppressed = Boolean(rt.suppressed)
      const introPlaying = Boolean(rt.introPlaying)
      const vid = otscResolveVideo()
      otscCurrentFile = vid
      const enabled = Boolean(underlayMode && loopBackground && !suppressed && vid)
      return {
        enabled,
        underlayMode,
        loopBackground,
        suppressed,
        introPlaying,
        alpha,
        glassOpacity,
        glassBlur,
        videoUrl: vid ? `ot-starcurtain://media/active.mp4?v=${vid.ver}` : '',
        videoName: vid ? vid.name : '',
        version: vid ? vid.ver : '',
      }
    }

    const otscPushState = (force = false) => {
      try {
        const st = otscComputeState()
        const sig = JSON.stringify(st)
        if (!force && sig === otscLastSig) return st
        otscLastSig = sig
        if (website && website.webContents && !website.webContents.isDestroyed()) {
          website.webContents.send('otsc:update', st)
        }
        return st
      } catch { return null }
    }

    try {
      if (partition && partition.protocol && typeof partition.protocol.handle === 'function') {
        partition.protocol.handle('ot-starcurtain', async req => {
          try {
            if (!otscCurrentFile) otscComputeState()
            const vid = otscCurrentFile || otscResolveVideo()
            if (!vid || !vid.filePath || !fs.existsSync(vid.filePath)) {
              return new Response('Not Found', { status: 404 })
            }
            const stat = fs.statSync(vid.filePath)
            const total = stat.size
            const mime = otscMime(vid.filePath)
            const baseHeaders = {
              'Content-Type': mime,
              'Accept-Ranges': 'bytes',
              'Cache-Control': 'no-store',
              'Access-Control-Allow-Origin': '*',
            }
            if (req.method === 'HEAD') {
              return new Response(null, { status: 200, headers: { ...baseHeaders, 'Content-Length': String(total) } })
            }
            const rangeHeader = req.headers.get('range') || req.headers.get('Range') || ''
            let start = 0
            let end = total - 1
            let status = 200
            if (rangeHeader) {
              const m = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim())
              if (m) {
                if (m[1] === '' && m[2] !== '') {
                  const suffix = Math.min(total, parseInt(m[2], 10) || 0)
                  start = Math.max(0, total - suffix)
                  end = total - 1
                } else {
                  start = Math.max(0, parseInt(m[1], 10) || 0)
                  end = m[2] !== '' ? Math.min(total - 1, parseInt(m[2], 10)) : total - 1
                }
                if (start > end || start >= total) {
                  return new Response(null, {
                    status: 416,
                    headers: { ...baseHeaders, 'Content-Range': `bytes */${total}` },
                  })
                }
                status = 206
                baseHeaders['Content-Range'] = `bytes ${start}-${end}/${total}`
              }
            }
            const chunkLen = end - start + 1
            baseHeaders['Content-Length'] = String(chunkLen)
            const nodeStream = fs.createReadStream(vid.filePath, { start, end, highWaterMark: 256 * 1024 })
            let closed = false
            const bodyStream = new ReadableStream({
              start(controller) {
                nodeStream.on('data', chunk => {
                  if (closed) { nodeStream.destroy(); return }
                  try {
                    controller.enqueue(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength))
                    if (controller.desiredSize !== null && controller.desiredSize <= 0) nodeStream.pause()
                  } catch {
                    closed = true
                    nodeStream.destroy()
                  }
                })
                nodeStream.on('end', () => {
                  if (!closed) { closed = true; try { controller.close() } catch {} }
                })
                nodeStream.on('error', err => {
                  if (!closed) { closed = true; try { controller.error(err) } catch {} }
                })
              },
              pull() {
                if (!closed && nodeStream.isPaused()) nodeStream.resume()
              },
              cancel() {
                closed = true
                nodeStream.destroy()
              },
            })
            return new Response(bodyStream, { status, headers: baseHeaders })
          } catch (err) {
            return new Response(String(err && err.message || 'Internal Error'), { status: 500 })
          }
        })
      }
    } catch (e) { console.warn('[ot-starcurtain] protocol.handle:', e) }

    // 双保险：若远端响应带 Content-Security-Policy，自动放行 media-src ot-starcurtain:
    try {
      partition.webRequest.onHeadersReceived({ urls: PAGE_URL_PATTERNS }, (details, callback) => {
        try {
          const headers = details.responseHeaders ? { ...details.responseHeaders } : {}
          for (const key of Object.keys(headers)) {
            if (key.toLowerCase() !== 'content-security-policy') continue
            const vals = Array.isArray(headers[key]) ? headers[key] : [String(headers[key] || '')]
            headers[key] = vals.map(v => {
              if (!v || v.includes('ot-starcurtain:')) return v
              if (/media-src\s+/i.test(v)) return v.replace(/media-src\s+/i, '$&ot-starcurtain: ')
              return `${v}; media-src 'self' ot-starcurtain: blob: data:`
            })
          }
          callback({ responseHeaders: headers })
        } catch { callback({}) }
      })
    } catch (e) { console.warn('[ot-starcurtain] onHeadersReceived:', e) }

    ipcMain.handle('otsc:state', event => {
      fromWebsite(event)
      return otscComputeState()
    })

    let otscWatchDebounce = null
    const otscSchedulePush = () => {
      if (otscWatchDebounce) clearTimeout(otscWatchDebounce)
      otscWatchDebounce = setTimeout(() => { otscPushState(false) }, 25)
    }
    try {
      if (fs.existsSync(otscDir)) {
        fs.watch(otscDir, { persistent: false }, () => otscSchedulePush()).on('error', () => {})
      }
    } catch {}
    // 1.2s 轻量兜底同步（应对 StarCurtain 目录新建或 Windows fs.watch 偶发漏事件）
    const otscPoll = setInterval(() => { otscPushState(false) }, 1200)
    if (typeof otscPoll.unref === 'function') otscPoll.unref()
  }
  // OT-STARCURTAIN-UNDERLAY-END
""".strip('\n')


def patch_main_cjs(src: str) -> str:
    # 若已打过旧版补丁，先清理，保证幂等
    import re
    src = re.sub(
        r'// OT-STARCURTAIN-UNDERLAY-SCHEME-BEGIN[\s\S]*?// OT-STARCURTAIN-UNDERLAY-SCHEME-END\r?\n',
        '',
        src,
    )
    src = re.sub(
        r'\r?\n  // OT-STARCURTAIN-UNDERLAY-BEGIN[\s\S]*?// OT-STARCURTAIN-UNDERLAY-END\r?\n',
        '',
        src,
    )

    # 1) 顶部 require('electron') 增加 protocol 与 screen（若尚未包含）
    m_elec = re.search(r"const\s*\{([^}]+)\}\s*=\s*require\('electron'\)", src)
    if not m_elec:
        raise RuntimeError("未找到 main.cjs 顶部 require('electron') 解构语句")
    imports = m_elec.group(1)
    add_names = []
    if not re.search(r'\bprotocol\b', imports):
        add_names.append('protocol')
    if not re.search(r'\bscreen\b', imports):
        add_names.append('screen')
    if add_names:
        new_imports = imports.rstrip() + ', ' + ', '.join(add_names) + ' '
        src = src[:m_elec.start(1)] + new_imports + src[m_elec.end(1):]

    # 在 require('electron') 行后立即插入 registerSchemesAsPrivileged
    m_elec2 = re.search(r"const\s*\{[^}]+\}\s*=\s*require\('electron'\)\r?\n", src)
    assert m_elec2 is not None
    src = src[:m_elec2.end()] + SCHEME_SNIPPET + '\n' + src[m_elec2.end():]

    # 2) 在 fromWebsite 定义之后插入协议注册、CSP 放行、配置监听与 IPC
    anchor = "  const fromWebsite = event => {\n    if (!website || event.sender !== website.webContents || event.senderFrame !== website.webContents.mainFrame ||\n        new URL(event.senderFrame.url).origin !== PAGE) throw new Error('Unsupported caller')\n  }"
    idx = src.find(anchor)
    if idx < 0:
        # 兼容 CRLF
        anchor_crlf = anchor.replace('\n', '\r\n')
        idx = src.find(anchor_crlf)
        if idx < 0:
            raise RuntimeError('未找到 main.cjs 中的 fromWebsite 锚点')
        insert_at = idx + len(anchor_crlf)
        sep = '\r\n'
    else:
        insert_at = idx + len(anchor)
        sep = '\n'

    body = BODY_SNIPPET.replace('\n', sep)
    src = src[:insert_at] + sep + body + sep + src[insert_at:]

    # 3) 主窗口默认尺寸 1920x(1080 + TITLEBAR_HEIGHT) + useContentSize + 正中心居中
    src = re.sub(
        r'\r?\n  // OT-WINDOW-SIZE-BEGIN[\s\S]*?// OT-WINDOW-SIZE-END\r?\n',
        '\n',
        src,
    )
    win_old = '  window = new BrowserWindow({ width: 1280, height: 860, minWidth: 860, minHeight: 620,'
    win_new = '  window = new BrowserWindow({ width: 1920, height: 1080 + TITLEBAR_HEIGHT, useContentSize: true, center: true, minWidth: 860, minHeight: 620,'
    if win_old in src:
        src = src.replace(win_old, win_new, 1)
    elif win_new not in src:
        raise RuntimeError('未找到 main.cjs 主窗口 BrowserWindow({ width: 1280, height: 860 ... }) 锚点')

    resize_anchor = "  window.on('resize', layout)"
    idx_r = src.find(resize_anchor)
    if idx_r < 0:
        raise RuntimeError("未找到 main.cjs 中 window.on('resize', layout) 锚点")
    win_center_snippet = (
        "  // OT-WINDOW-SIZE-BEGIN\n"
        "  try {\n"
        "    if (screen && typeof screen.getPrimaryDisplay === 'function') {\n"
        "      const wa = screen.getPrimaryDisplay().workArea\n"
        "      const targetW = Math.min(1920, Math.max(860, wa.width))\n"
        "      const targetContentH = 1080 + TITLEBAR_HEIGHT\n"
        "      window.setContentSize(targetW, Math.min(targetContentH, Math.max(620, wa.height)))\n"
        "      const b = window.getBounds()\n"
        "      const finalW = Math.min(b.width, wa.width)\n"
        "      const finalH = Math.min(b.height, wa.height)\n"
        "      const x = wa.x + Math.round((wa.width - finalW) / 2)\n"
        "      const y = wa.y + Math.round((wa.height - finalH) / 2)\n"
        "      window.setBounds({ x, y, width: finalW, height: finalH })\n"
        "    } else {\n"
        "      window.center()\n"
        "    }\n"
        "  } catch (e) { console.warn('[ot-window-size]', e) }\n"
        "  // OT-WINDOW-SIZE-END\n"
    ).replace('\n', sep)
    src = src[:idx_r] + win_center_snippet + src[idx_r:]
    return src
