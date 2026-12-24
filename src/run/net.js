// Faux réseau : réponses fidèles aux vraies API (mêmes routes, mêmes champs), avec des films libres.
// Fonction autonome : son texte est aussi copié dans les cadres isolés.
export function makeNet() {
  const films = [
    { Id: 'bbb', Name: 'Big Buck Bunny', ProductionYear: 2008, s: 596, Container: 'mp4', Genres: ['Animation', 'Comédie'], n: 6.4, tmdb: 10378 },
    { Id: 'sintel', Name: 'Sintel', ProductionYear: 2010, s: 888, Container: 'mkv', Genres: ['Animation', 'Fantastique'], n: 7.3, tmdb: 45745 },
    { Id: 'tears', Name: 'Tears of Steel', ProductionYear: 2012, s: 734, Container: 'mkv', Genres: ['Science-Fiction'], n: 5.7, tmdb: 133701 },
    { Id: 'cosmos', Name: 'Cosmos Laundromat', ProductionYear: 2015, s: 730, Container: 'mp4', Genres: ['Animation', 'Science-Fiction'], n: 7.0, tmdb: 358332 },
  ]
  const pos = { sintel: 300 }
  const item = (f) => ({ Name: f.Name, Id: f.Id, Type: 'Movie', MediaType: 'Video', ProductionYear: f.ProductionYear, RunTimeTicks: f.s * 1e7, Container: f.Container, Genres: f.Genres, CommunityRating: f.n, ImageTags: { Primary: 'tag' + f.Id }, UserData: { PlaybackPositionTicks: (pos[f.Id] || 0) * 1e7, Played: false, IsFavorite: false } })
  const calls = [], radarr = [{ id: 1, title: 'Sintel', year: 2010, tmdbId: 45745, hasFile: true, monitored: true }], magnets = {}, swarm = {}
  const demandes = []
  let down = false, fatigue = 0
  const res = (status, body, type) => ({ ok: status >= 200 && status < 300, status, headers: { get: (k) => (k.toLowerCase() === 'content-type' ? type || 'application/json' : null) }, text: async () => (typeof body === 'string' ? body : body === undefined ? '' : JSON.stringify(body)), json: async () => { if (body === undefined) throw new SyntaxError('Unexpected end of JSON input'); return typeof body === 'string' ? JSON.parse(body) : JSON.parse(JSON.stringify(body)) } })
  const ad = (data) => res(200, { status: 'success', data }), adErr = (code, message) => res(200, { status: 'error', error: { code, message } })
  async function handle(url, o) {
    const u = new URL(url), m = (o.method || 'GET').toUpperCase(), p = u.pathname, q = u.searchParams
    const H = Object.fromEntries(Object.entries(o.headers || {}).map(([k, v]) => [k.toLowerCase(), String(v)]))
    const form = o.body instanceof URLSearchParams ? o.body : null
    let body = {}
    if (form) body = Object.fromEntries(form); else if (typeof o.body === 'string') { try { body = JSON.parse(o.body) } catch { body = Object.fromEntries(new URLSearchParams(o.body)) } }
    calls.push({ method: m, url: String(url), path: p, query: Object.fromEntries(q), headers: H, body })
    if (down) throw new TypeError('fetch failed')
    if (u.host === 'jellyfin:8096') {
      const a = H.authorization || '', tok = (a.match(/Token="([^"]*)"/) || [])[1]
      if (p === '/System/Info/Public') return res(200, { ServerName: 'Lumio', Version: '12.4.0', ProductName: 'Jellyfin Server', Id: 'srv1' })
      if (p === '/Users/AuthenticateByName' && m === 'POST') {
        if (!/^MediaBrowser /.test(a) || !/Client="[^"]+"/.test(a) || !/DeviceId="[^"]+"/.test(a) || !/Device="[^"]+"/.test(a) || !/Version="[^"]+"/.test(a)) return res(400, 'Error processing request.', 'text/plain')
        return body.Username === 'lumio' && body.Pw === 'demo' ? res(200, { User: { Id: 'u1', Name: 'lumio' }, AccessToken: 'jeton-demo', ServerId: 'srv1' }) : res(401, 'Error processing request.', 'text/plain')
      }
      if (/\/Images\//.test(p)) return res(200, 'image', 'image/webp')
      if (!/^MediaBrowser /.test(a) || !['jeton-demo', 'cle-jellyfin'].includes(tok)) return res(401)
      if (p === '/UserViews') return res(200, { Items: [{ Name: 'Films', Id: 'lib-films', CollectionType: 'movies' }, { Name: 'Séries', Id: 'lib-series', CollectionType: 'tvshows' }], TotalRecordCount: 2 })
      const lower = Object.fromEntries([...q].map(([k, v]) => [k.toLowerCase(), v]))
      if (p === '/Items') {
        let l = lower.parentid === 'lib-series' || (lower.includeitemtypes && !/Movie/.test(lower.includeitemtypes)) ? [] : [...films]
        if (!lower.parentid && lower.recursive !== 'true') l = []
        if (lower.searchterm) l = l.filter((f) => f.Name.toLowerCase().includes(lower.searchterm.toLowerCase()))
        if (lower.genres) l = l.filter((f) => f.Genres.includes(lower.genres))
        if (/SortName/.test(lower.sortby || '')) l.sort((x, y) => x.Name.localeCompare(y.Name))
        if (/ProductionYear|PremiereDate/.test(lower.sortby || '')) l.sort((x, y) => x.ProductionYear - y.ProductionYear)
        if (/Desc/.test(lower.sortorder || '')) l.reverse()
        const st = +(lower.startindex || 0), total = l.length
        return res(200, { Items: l.slice(st, lower.limit ? st + +lower.limit : undefined).map(item), TotalRecordCount: total, StartIndex: st })
      }
      if (p === '/UserItems/Resume') return res(200, { Items: films.filter((f) => pos[f.Id]).map(item), TotalRecordCount: 1 })
      let x = p.match(/^\/Items\/([^/]+)$/)
      if (x) { const f = films.find((y) => y.Id === x[1]); return f ? res(200, item(f)) : res(404) }
      x = p.match(/^\/Items\/([^/]+)\/PlaybackInfo$/)
      if (x && m === 'POST') {
        const f = films.find((y) => y.Id === x[1]); if (!f) return res(404)
        const direct = (body.DeviceProfile?.DirectPlayProfiles || []).some((d) => (d.Container || '').split(',').includes(f.Container))
        return res(200, { MediaSources: [{ Id: 'src-' + f.Id, Container: f.Container, SupportsDirectPlay: direct, SupportsDirectStream: direct, SupportsTranscoding: true, ...(direct ? {} : { TranscodingUrl: `/videos/${f.Id}/master.m3u8?MediaSourceId=src-${f.Id}&PlaySessionId=ps1&ApiKey=${tok}`, TranscodingSubProtocol: 'hls', TranscodingContainer: 'ts' }) }], PlaySessionId: 'ps1' })
      }
      if (p === '/Sessions' && m === 'GET') return res(200, [{ Id: 'tv1', DeviceName: 'TV du salon', Client: 'Lumio TV', SupportsRemoteControl: true, PlayState: { IsPaused: false } }, { Id: 'web1', DeviceName: 'Firefox', Client: 'Jellyfin Web', SupportsRemoteControl: false, PlayState: {} }])
      if (/^\/Sessions\/Playing(\/Progress|\/Stopped)?$/.test(p) && m === 'POST') { if (!body.ItemId) return res(400); if (body.PositionTicks != null) pos[body.ItemId] = body.PositionTicks / 1e7; return res(204) }
      if (/^\/Sessions\/[^/]+\/Playing(\/\w+)?$/.test(p) && m === 'POST') return res(p.split('/')[2] === 'tv1' ? 204 : 404)
      return res(404)
    }
    if (u.host === 'radarr:7878') {
      if ((H['x-api-key'] || q.get('apikey')) !== 'cle-radarr') return res(401, { error: 'Unauthorized' })
      if (p === '/api/v3/movie' && m === 'GET') return res(200, radarr)
      if (p === '/api/v3/movie' && m === 'POST') {
        const miss = ['title', 'tmdbId', 'qualityProfileId', 'rootFolderPath'].filter((k) => !body[k])
        if (miss.length) return res(400, miss.map((k) => ({ propertyName: k, errorMessage: `'${k}' must not be empty.` })))
        if (radarr.some((r) => r.tmdbId === body.tmdbId)) return res(400, [{ propertyName: 'TmdbId', errorMessage: 'This movie has already been added' }])
        const r = { id: radarr.length + 1, hasFile: false, ...body }; radarr.push(r); return res(201, r)
      }
      if (p === '/api/v3/movie/lookup') { const t = (q.get('term') || '').toLowerCase(); return res(200, films.filter((f) => t === 'tmdb:' + f.tmdb || f.Name.toLowerCase().includes(t)).map((f) => ({ title: f.Name, year: f.ProductionYear, tmdbId: f.tmdb }))) }
      if (p === '/api/v3/qualityprofile') return res(200, [{ id: 4, name: 'HD-1080p' }, { id: 5, name: 'Ultra-HD' }])
      if (p === '/api/v3/rootfolder') return res(200, [{ id: 1, path: '/films', freeSpace: 268435456000 }])
      if (p === '/api/v3/queue') return res(200, { totalRecords: 1, records: [{ movieId: 1, title: 'Sintel.2010.1080p', size: 1000, sizeleft: 250, status: 'downloading' }] })
      if (p === '/api/v3/command' && m === 'POST') return res(201, { id: 9, name: body.name, status: 'queued' })
      return res(404, { message: 'NotFound' })
    }
    if (u.host === 'sonarr:8989') {
      if (H['x-api-key'] !== 'cle-sonarr') return res(401, { error: 'Unauthorized' })
      if (p === '/api/v3/calendar') return res(200, [{ title: 'Pilote', seasonNumber: 1, episodeNumber: 1, airDateUtc: '2026-12-24T20:00:00Z', hasFile: false, series: { title: 'Pioneer One' } }, { title: 'La suite', seasonNumber: 1, episodeNumber: 2, airDateUtc: '2026-12-31T20:00:00Z', hasFile: true, series: { title: 'Pioneer One' } }])
      return res(404, { message: 'NotFound' })
    }
    if (u.host === 'prowlarr:9696') {
      const key = H['x-api-key'] || q.get('apikey')
      const rel = [{ guid: 'a1', title: 'Sintel.2010.2160p.WEB.mkv', size: 5200000000, seeders: 12, indexer: 'Films libres' }, { guid: 'a2', title: 'Sintel.2010.1080p.WEB.mkv', size: 1400000000, seeders: 48, indexer: 'Films libres' }, { guid: 'a3', title: 'Sintel.2010.1080p.CAM.mkv', size: 700000000, seeders: 90, indexer: 'Archives' }, { guid: 'a4', title: 'Sintel.2010.720p.WEB.mkv', size: 600000000, seeders: 0, indexer: 'Archives' }]
      const xml = /^\/\d+\/api$/.test(p)
      if (key !== 'cle-prowlarr') return xml ? res(401, '<error code="100" description="Invalid API Key"/>', 'application/xml') : res(401, { error: 'Unauthorized' })
      if (p === '/api/v1/indexer') return res(200, [{ id: 1, name: 'Films libres', enable: true, protocol: 'torrent' }, { id: 2, name: 'Archives', enable: false, protocol: 'torrent' }])
      const t = (q.get('query') || q.get('q') || '').toLowerCase(), hit = rel.filter((r) => r.title.toLowerCase().includes(t))
      if (p === '/api/v1/search') return res(200, hit)
      if (xml && q.get('t') === 'caps') return res(200, '<caps><searching><search available="yes" supportedParams="q"/><movie-search available="yes" supportedParams="q,tmdbid"/></searching><categories><category id="2000" name="Movies"/><category id="5000" name="TV"/></categories></caps>', 'application/xml')
      if (xml) return res(200, `<rss><channel>${hit.map((r) => `<item><title>${r.title}</title><size>${r.size}</size><torznab:attr name="seeders" value="${r.seeders}"/></item>`).join('')}</channel></rss>`, 'application/rss+xml')
      return res(404, { message: 'NotFound' })
    }
    // Tracker BitTorrent d'exercice : les paramètres et les champs du protocole (BEP 3), empreintes écrites en hexadécimal.
    if (u.host === 'tracker:6969') {
      const ben = (v) => (typeof v === 'number' ? `i${v}e` : typeof v === 'string' ? `${v.length}:${v}` : Array.isArray(v) ? `l${v.map(ben).join('')}e` : `d${Object.keys(v).sort().map((k) => ben(k) + ben(v[k])).join('')}e`)
      if (p !== '/announce') return res(404, 'Not Found', 'text/plain')
      const miss = ['info_hash', 'peer_id', 'port'].find((k) => !q.get(k))
      if (miss) return res(200, ben({ 'failure reason': `missing ${miss}` }), 'text/plain')
      const l = (swarm[q.get('info_hash')] ||= [{ id: 'pair-seeder', ip: '10.0.0.2', port: 6881, left: 0 }, { id: 'pair-leecher', ip: '10.0.0.3', port: 6882, left: 500 }]), i = l.findIndex((x) => x.id === q.get('peer_id'))
      if (i >= 0) l.splice(i, 1)
      const others = [...l]
      if (q.get('event') !== 'stopped') l.push({ id: q.get('peer_id'), ip: '10.0.0.9', port: +q.get('port'), left: +(q.get('left') ?? 1) })
      return res(200, ben({ complete: l.filter((x) => !x.left).length, incomplete: l.filter((x) => x.left).length, interval: 1800, peers: others.map((x) => ({ ip: x.ip, 'peer id': x.id, port: x.port })) }), 'text/plain')
    }
    if (u.host === 'archive.org') {
      const it = [{ id: 'Sintel', title: 'Sintel', year: '2010', lic: 'http://creativecommons.org/licenses/by/3.0/', h: '5301d943b64fa79bc6e1ab36fae18dec67995bfb' }, { id: 'exemple-bunny', title: 'Big Buck Bunny', year: '2008', lic: 'http://creativecommons.org/licenses/by/3.0/', h: 'aa01d943b64fa79bc6e1ab36fae18dec67995b01' }, { id: 'exemple-tears', title: 'Tears of Steel', year: '2012', lic: 'http://creativecommons.org/licenses/by/3.0/', h: 'bb01d943b64fa79bc6e1ab36fae18dec67995b02' }, { id: 'exemple-sans-torrent', title: 'Sintel, affiche', year: '2010', lic: 'http://creativecommons.org/licenses/by/3.0/', type: 'image' }]
      if (p === '/advancedsearch.php') {
        if (q.get('output') !== 'json') return res(200, '<!DOCTYPE html><title>Advanced Search</title>', 'text/html')
        const t = q.get('q') || '', f = q.getAll('fl[]'), w = t.replace(/\w+:\([^)]*\)|\w+:\S+|\bAND\b/g, (x) => (/^title:/.test(x) ? x.slice(6) : '')).replace(/[()"]/g, '').trim().toLowerCase()
        const hit = it.filter((x) => x.title.toLowerCase().includes(w) && (!/mediatype:\(?movies/.test(t) || !x.type)), n = +(q.get('rows') || 50), st = n * (+(q.get('page') || 1) - 1)
        const full = (x) => ({ identifier: x.id, title: x.title, year: x.year, mediatype: x.type || 'movies', licenseurl: x.lic })
        return res(200, { responseHeader: { status: 0 }, response: { numFound: hit.length, start: st, docs: hit.slice(st, st + n).map((x) => Object.fromEntries(Object.entries(full(x)).filter(([k]) => !f.length || f.includes(k)))) } })
      }
      const x = p.match(/^\/metadata\/([^/]+)$/)
      if (x) { const y = it.find((z) => z.id === x[1]); return res(200, y ? { metadata: { identifier: y.id, title: y.title, licenseurl: y.lic }, files: [{ name: y.id + (y.type ? '.jpg' : '.mp4'), format: y.type ? 'JPEG' : 'MPEG4', size: '1400000' }, ...(y.h ? [{ name: y.id + '_archive.torrent', format: 'Archive BitTorrent', btih: y.h, size: '37658' }] : [])], files_count: y.h ? 2 : 1 } : {}) }
      return res(404, 'Not Found', 'text/plain')
    }
    // Tracker privé d'exercice : mêmes routes et mêmes champs que UNIT3D, logiciel libre de tracker.
    if (u.host === 'tracker.exemple') {
      if ((q.get('api_token') || (H.authorization || '').replace(/^Bearer /, '')) !== 'cle-tracker') return res(401, { message: 'Unauthenticated.' })
      if (p === '/api/user') return res(200, { username: 'lumio', group: 'User', uploaded: '50 GiB', downloaded: '20 GiB', ratio: '2.5', buffer: '30 GiB', seeding: 4, leeching: 1, seedbonus: '120.00', hit_and_runs: 0 })
      const all = [[11, 'Sintel 2010 1080p WEB', 45745, 1400000000, 48, 3, '100%', '1080p'], [12, 'Sintel 2010 2160p WEB', 45745, 5200000000, 12, 1, '0%', '2160p'], [13, 'Sintel 2010 720p WEB', 45745, 600000000, 0, 2, '0%', '720p'], [14, 'Big Buck Bunny 2008 1080p WEB', 10378, 900000000, 30, 0, '0%', '1080p'], [15, 'Tears of Steel 2012 1080p WEB', 133701, 1100000000, 7, 1, '50%', '1080p']]
      const one = ([id, name, tmdb, size, s, le, free, r]) => ({ type: 'torrent', id: String(id), attributes: { name, category: 'Films', resolution: r, size, freeleech: free, seeders: s, leechers: le, tmdb_id: tmdb, details_link: `https://tracker.exemple/torrents/${id}`, download_link: `https://tracker.exemple/torrent/download/${id}.cle-rss-perso` } })
      if (p === '/api/torrents/filter') {
        const k = { seeders: 4, size: 3, name: 1 }[q.get('sortField')], sg = q.get('sortDirection') === 'asc' ? 1 : -1, n = Math.min(+(q.get('perPage') || 25), 100)
        const l = all.filter((a) => (!q.get('name') || a[1].toLowerCase().includes(q.get('name').toLowerCase())) && (!q.get('tmdbId') || a[2] === +q.get('tmdbId')) && (!q.get('alive') || a[4] > 0))
        if (k) l.sort((a, b) => (a[k] > b[k] ? sg : a[k] < b[k] ? -sg : 0))
        return res(200, { data: l.slice(0, n).map(one) })
      }
      if (p === '/api/torrents') return res(200, { data: all.map(one) })
      const x = p.match(/^\/api\/torrents\/(\d+)$/), y = x && all.find((a) => a[0] === +x[1])
      return y ? res(200, one(y)) : res(404, { message: 'Not Found' })
    }
    if (u.host === 'api.alldebrid.com') {
      if (p === '/v4/ping') return ad({ ping: 'pong' })
      if (!H.authorization) return adErr('AUTH_MISSING_APIKEY', 'The auth apikey was not sent')
      if (H.authorization !== 'Bearer cle-alldebrid') return adErr('AUTH_BAD_APIKEY', 'The auth apikey is invalid')
      if (p === '/v4/user') return ad({ user: { username: 'lumio', isPremium: true, premiumUntil: 1814313600 } })
      if (p === '/v4/magnet/upload' && m === 'POST') {
        const l = form ? form.getAll('magnets[]') : [].concat(body['magnets[]'] || [])
        return ad({ magnets: l.map((g) => { const hash = (g.match(/btih:([a-z0-9]+)/i) || [])[1]; if (!hash) return { magnet: g, error: { code: 'MAGNET_INVALID_URI', message: 'Magnet is not valid' } }; const id = 1000 + Object.keys(magnets).length; magnets[id] = { id, n: 0 }; return { magnet: g, hash, name: 'Sintel', id, size: 1400000000, ready: false } }) })
      }
      if (p === '/v4.1/magnet/status' && m === 'POST') {
        const g = magnets[body.id]; if (body.id && !g) return adErr('MAGNET_INVALID_ID', 'This magnet ID does not exists or is invalid')
        const one = (z) => { z.n++; const c = z.n > 2 ? 4 : z.n === 1 ? 0 : 1; return { id: z.id, filename: 'Sintel', size: 1400000000, status: { 0: 'In Queue', 1: 'Downloading', 4: 'Ready' }[c], statusCode: c, downloaded: c === 4 ? 1400000000 : c * 700000000 } }
        return ad({ magnets: (g ? [g] : Object.values(magnets)).map(one) })
      }
      if (p === '/v4/magnet/files' && m === 'POST') return ad({ magnets: [{ id: String(form ? form.get('id[]') : body['id[]']), files: [{ n: 'Sintel', e: [{ n: 'Sintel.mkv', s: 1398000000, l: 'https://alldebrid.com/f/abc' }, { n: 'lisezmoi.txt', s: 1200, l: 'https://alldebrid.com/f/def' }] }] }] })
      if (p === '/v4/link/unlock' && m === 'POST') return body.link ? ad({ link: 'https://exemple.debrid.it/dl/xyz/Sintel.mkv', filename: 'Sintel.mkv', filesize: 1398000000, host: 'alldebrid', id: 'xyz' }) : adErr('LINK_IS_MISSING', 'No link was sent')
      return adErr('404', 'Endpoint doesnt exist')
    }
    // Le petit serveur d'essai du cours JavaScript : ouvert à tous, sans clé.
    if (u.host === 'api.test') {
      const villes = [{ id: 1, nom: 'Brest', temps: 'Pluie', degres: 12 }, { id: 2, nom: 'Nice', temps: 'Soleil', degres: 19 }, { id: 3, nom: 'Lille', temps: 'Nuages', degres: 9 }]
      if (p === '/villes') return res(200, villes)
      const v = p.match(/^\/villes\/(\d+)$/)
      if (v) { const x = villes.find((y) => y.id === +v[1]); return x ? res(200, x) : res(404, { erreur: 'Ville inconnue' }) }
      if (p === '/messages' && m === 'POST') return body?.texte ? res(201, { id: 1, texte: body.texte }) : res(400, { erreur: 'Il manque le texte' })
      if (p === '/livres') { const l = ['Momo', 'Dune', 'Candide', 'Ulysse', 'Germinal'], n = +(q.get('page') || 1); return n < 1 ? res(400, { erreur: 'La page commence à 1' }) : res(200, { livres: l.slice(n * 2 - 2, n * 2), page: n, total: l.length }) }
      if (p === '/lent') { await new Promise((ok, non) => { setTimeout(ok, 1500); o.signal?.addEventListener('abort', () => non(o.signal.reason)) }); return res(200, { ok: true }) }
      if (p === '/capricieux') return ++fatigue % 3 ? res(503, { erreur: 'Reviens plus tard' }) : res(200, { ok: true })
      if (p === '/avis') { if (!H['x-cle']) return res(401, { erreur: 'Il manque la note X-Cle' }); if (m !== 'POST') return res(405, { erreur: 'Utilise POST' }); return !body?.film || !(body.note >= 0 && body.note <= 5) ? res(400, { erreur: 'film et note (0 à 5) sont obligatoires' }) : res(201, { id: 7, film: body.film, note: body.note }) }
      return res(404, { erreur: 'Adresse inconnue' })
    }
    if (u.host === 'lumio:3456') {
      if (p === '/api/login' && m === 'POST') return body.nom === 'lumio' && body.motDePasse === 'demo' ? res(200, { jeton: 'jeton-lumio', nom: 'lumio' }) : res(401, { erreur: 'Nom ou mot de passe incorrect' })
      if (H.authorization !== 'Bearer jeton-lumio') return res(401, { erreur: 'Connecte-toi' })
      const small = (f) => ({ id: f.Id, titre: f.Name, annee: f.ProductionYear, minutes: Math.round(f.s / 60), affiche: null })
      if (p === '/api/films') { const r = (q.get('q') || '').toLowerCase(); return res(200, films.filter((f) => f.Name.toLowerCase().includes(r)).map(small)) }
      let x = p.match(/^\/api\/films\/([^/]+)$/)
      if (x) { const f = films.find((y) => y.Id === x[1]); return f ? res(200, { ...small(f), genres: f.Genres, note: f.n }) : res(404, { erreur: 'Film introuvable' }) }
      x = p.match(/^\/api\/films\/([^/]+)\/lecture$/)
      if (x) return res(200, { url: `http://jellyfin:8096/videos/${x[1]}/master.m3u8?ApiKey=jeton-demo`, reprise: pos[x[1]] || 0 })
      if (p === '/api/position' && m === 'POST') return res(204)
      if (p === '/api/demandes') { if (m === 'POST') { demandes.push({ id: demandes.length + 1, titre: body.titre, etat: 'demandé' }); return res(201, demandes[demandes.length - 1]) } return res(200, demandes) }
      return res(404, { erreur: 'Route inconnue' })
    }
    throw new TypeError('fetch failed')
  }
  return { calls, setDown: (v) => { down = v }, fetch: async (url, o = {}) => { await new Promise((r) => setTimeout(r, 5)); return handle(String(url), o) } }
}
