/* Tubegalore 站点插件：聚合成人视频站，站内没有详情页。
 * 列表、搜索、分类、演员页都解析 div.card 卡片；作品 id 是 /out/ 地址里的原始 l 载荷加 c 令牌。
 * 播放走应用内网页（webVideo）：l 载荷先百分号解码再 base64 解码得到外部源站地址；
 * 解码失败时回退读取 /out/ 跳转：302 Location、最终地址或 meta refresh。
 */
Park.register({
  i18n: {
    'zh-Hant': {
      '聚合成人视频站，支持热门/* Tubegalore 站点插件：聚合成人视频站，站内没有详情页。
 * 列表、搜索、分类、演员页都解析 div.card 卡片；作品 id 是 /out/ 地址里的原始 l 载荷加 c 令牌。
 * 播放走应用内网页（webVideo）：l 载荷先百分号解码再 base64 解码得到外部源站地址；
 * 解码失败时回退读取 /out/ 跳转：302 Location、最终地址或 meta refresh；
 * 最后探测跳转链，把中转域跳到真实播放页的最终地址返回，并声明沿途域名。
 */
Park.register({
  i18n: {
    'zh-Hant': {
      '聚合成人视频站，支持热门、评分、分类与搜索': '聚合成人影片站，支援熱門、評分、分類與搜尋',
      '按关键词搜索视频': '依關鍵字搜尋影片',
      '页面不存在': '頁面不存在',
      '站点请求失败': '站台請求失敗',
      '视频列表解析失败': '影片清單解析失敗',
      '播放地址解析失败': '播放位址解析失敗',
      '视频分类无效': '影片分類無效',
      '筛选参数无效': '篩選參數無效',
      '视频列表地址无效': '影片清單位址無效',
      '未找到视频分类': '找不到影片分類',
    },
    ja: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'アグリゲート型成人動画サイト。人気・評価・カテゴリ・検索に対応',
      '按关键词搜索视频': 'キーワードで動画を检索',
      '页面不存在': 'ページが見つかりません',
      '站点请求失败': 'サイトへのリクエストが失敗しました',
      '视频列表解析失败': '動画リストの解析に失敗しました',
      '播放地址解析失败': '再生アドレスの解析に失敗しました',
      '视频分类无效': '動画カテゴリが無効です',
      '筛选参数无效': 'フィルタパラメータが無効です',
      '视频列表地址无效': '動画リストのアドレスが無効です',
      '未找到视频分类': '動画カテゴリが見つかりません',
    },
    ko: {
      '聚合成人视频站，支持热门、评分、分类与搜索': '애그리게이션 성인 동영상 사이트. 인기, 평점, 분류, 검색 지원',
      '按关键词搜索视频': '키워드로 동영상을 검색',
      '页面不存在': '페이지가 없습니다',
      '站点请求失败': '사이트 요청 실패',
      '视频列表解析失败': '동영상 목록 분석 실패',
      '播放地址解析失败': '재생 주소 분석 실패',
      '视频分类无效': '동영상 분류가 잘못되었습니다',
      '筛选参数无效': '필터 매개변수가 잘못되었습니다',
      '视频列表地址无效': '동영상 목록 주소가 잘못되었습니다',
      '未找到视频分类': '동영상 분류를 찾을 수 없습니다',
    },
    en: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Aggregated adult video site with popular, rating, category and search feeds',
      '按关键词搜索视频': 'Search videos by keyword',
      '页面不存在': 'Page not found',
      '站点请求失败': 'Site request failed',
      '视频列表解析失败': 'Failed to parse video list',
      '播放地址解析失败': 'Failed to resolve playback URL',
      '视频分类无效': 'Invalid video category',
      '筛选参数无效': 'Invalid filter parameter',
      '视频列表地址无效': 'Invalid video list URL',
      '未找到视频分类': 'No video categories found',
    },
    es: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Sitio agregado de vídeos para adultos con popular, valoración, categorías y búsqueda',
      '按关键词搜索视频': 'Buscar vídeos por palabra clave',
      '页面不存在': 'Página no encontrada',
      '站点请求失败': 'La solicitud al sitio falló',
      '视频列表解析失败': 'Error al analizar la lista de vídeos',
      '播放地址解析失败': 'Error al resolver la dirección de reproducción',
      '视频分类无效': 'Categoría de vídeo no válida',
      '筛选参数无效': 'Parámetro de filtro no válido',
      '视频列表地址无效': 'Dirección de la lista de vídeos no válida',
      '未找到视频分类': 'No se encontraron categorías de vídeos',
    },
    ru: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Агрегатор взрослых видео: популярное, рейтинг, категории и поиск',
      '按关键词搜索视频': 'Поиск видео по ключевому слову',
      '页面不存在': 'Страница не найдена',
      '站点请求失败': 'Не удалось выполнить запрос к сайту',
      '视频列表解析失败': 'Не удалось разобрать список видео',
      '播放地址解析失败': 'Не удалось разобрать адрес воспроизведения',
      '视频分类无效': 'Недопустимая категория видео',
      '筛选参数无效': 'Недопустимый параметр фильтра',
      '视频列表地址无效': 'Неверный адрес списка видео',
      '未找到视频分类': 'Категории видео не найдены',
    },
    ar: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'موقع تجميعي لأفلام البالغين مع الرائج والتقييم والفئات والبحث',
      '按关键词搜索视频': 'ابحث عن مقاطع الفيديو بكلمة مفتاحية',
      '页面不存在': 'الصفحة غير موجودة',
      '站点请求失败': 'فشل طلب الموقع',
      '视频列表解析失败': 'تعذر تحليل قائمة الفيديو',
      '播放地址解析失败': 'تعذر تحليل عنوان التشغيل',
      '视频分类无效': 'فئة فيديو غير صالحة',
      '筛选参数无效': 'معامل تصفية غير صالح',
      '视频列表地址无效': 'عنوان قائمة الفيديو غير صالح',
      '未找到视频分类': 'لم يتم العثور على فئات الفيديو',
    },
  },
  key: 'tubegalore',
  name: 'Tubegalore',
  version: '0.1.2',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#E05A8A',
  description: '聚合成人视频站，支持热门、评分、分类与搜索',
  homepage: 'https://www.tubegalore.com',
  domains: ['tubegalore.com'],
  language: 'zh',
  network: { mode: 'auto', origin: 'https://www.tubegalore.com', vpnHint: true },
  imageHeaders: { Referer: 'https://www.tubegalore.com/' },
  idPattern: '^[^~]+~[0-9a-f]{16}$',
  idExample: '3AASE84gJ0mJq211ZkVIeFRwRWhLAtl3aHR0cHM6Ly93d3cuZXBvcm5lci5jb20vdmlkZW8tanVpemhIMG1XS2YvamFwYW5lc2UtYW1hdGV1ci1tYWlkLWNvc3BsYXkta3V6dS8/dHJ4PTEyMjc3MzUyOTBhZWU2OTRiODE0NzNhMjU2YmVhMTI0MjA3MTLNAXuidGMBO6dwb3B1bGFyAdkweyJhbGwiOiIiLCJvcmllbnRhdGlvbiI6InN0cmFpZ2h0IiwicHJpY2luZyI6IiJ9wM5rH5cJwM0BRKRrdXp12T1beyIxIjoiNHVZZEVXdlZOSEYifSx7IjIiOiJPM3JlbmRtQjNFOSJ9LHsiMyI6IkFrZFdqVEZ6TlhSIn1d~47fa5e0460a1f72b',
  defaultFeed: 'popular',
  feeds: [
    { key: 'popular', label: '热门视频' },
    { key: 'rating', label: '顶级评分' },
    { key: 'new', label: '新视频' },
    { key: 'categories', label: '分类', options: [{ key: 'category', label: '分类', type: 'select', default: '', dynamic: true, values: [] }] },
  ],
  searchHint: '按关键词搜索视频',
  searchFilters: [
    { key: 'order_by', label: '排序', default: '', values: [
      { value: '', label: '默认（人气）' },
      { value: 'popular', label: '人气' },
      { value: 'date', label: '日期' },
      { value: 'duration', label: '持续时间' },
      { value: 'rating', label: '评分' },
    ] },
    { key: 'duration', label: '时长', default: '', values: [
      { value: '', label: '全部' },
      { value: '60', label: '1+ 分钟' },
      { value: '300', label: '5+ 分钟' },
      { value: '600', label: '10+ 分钟' },
      { value: '1200', label: '20+ 分钟' },
      { value: '1800', label: '30+ 分钟' },
      { value: '3600', label: '60+ 分钟' },
      { value: '0-600', label: '0-10 分钟' },
      { value: '0-1200', label: '0-20 分钟' },
    ] },
    { key: 'quality', label: '画质', default: '', values: [
      { value: '', label: '全部' },
      { value: 'hd', label: '高清' },
      { value: '4k', label: '4K' },
    ] },
    { key: 'publish_date', label: '发布时间', default: '', values: [
      { value: '', label: '全部' },
      { value: '1D', label: '过去 24 小时' },
      { value: '2D', label: '过去 2 天' },
      { value: '7D', label: '过去一周' },
      { value: '1M', label: '过去一个月' },
      { value: '3M', label: '过去 3 个月' },
      { value: '1Y', label: '过去一年' },
    ] },
  ],
  BASE: 'https://www.tubegalore.com',
  PAGE_SIZE: 120,
  ORDER_BY: ['', 'popular', 'date', 'duration', 'rating'],
  DURATIONS: ['', '60', '300', '600', '1200', '1800', '3600', '0-600', '0-1200'],
  QUALITIES: ['', 'hd', '4k'],
  PUBLISH_DATES: ['', '1D', '2D', '7D', '1M', '3M', '1Y'],
  // ── HTTP 与通用解析 ────────────────────────────────────────────

  async getPage(url) {
    const r = await this.http.get(url, { timeout: 30000 });
    if (r.status === 404) throw Park.error('NOT_FOUND', '页面不存在');
    if (!r.ok) throw Park.error('HTTP', '站点请求失败', { status: r.status, url: r.url || url });
    const final = Park.url.response(this, r, url);
    return { doc: Park.html.parse(r.body), url: (final && final.href) || url };
  },

  splitId(value) {
    // l 载荷是 base64，站点会原样保留其中的 / _ - 等字符，不能再按字符白名单过滤。
    const m = /^([^~]+)~([0-9a-f]{16})$/.exec(String(value || ''));
    return m ? { l: m[1], c: m[2] } : null;
  },

  // href 里的 l 载荷是百分号编码：解码后把 -/_ 还原为 +/，
  // 再做 base64 解码得到 latin1 二进制串。
  payloadOf(l) {
    let s;
    try { s = decodeURIComponent(l); } catch (_) { s = l; }
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    try { return atob(s); } catch (_) { return ''; }
  },

  payloadUrl(bin) {
    const m = /https?:\/\/[A-Za-z0-9\-_.~:/?#\[\]@!\$&'()*+,;=%]+/.exec(bin);
    return m ? m[0] : '';
  },

  payloadPid(bin) {
    const m = /\xAB([A-Za-z0-9]{11})\x02/.exec(bin);
    return m ? m[1] : '';
  },

  thumbUrl(pid) {
    return 'https://c3.ttcache.com/thumbnail/' + pid + '/288x162/0.jpg';
  },

  outUrl(parts) {
    return this.BASE + '/out/?l=' + parts.l + '&c=' + parts.c + '&v=3&';
  },

  cards(doc) {
    const items = [];
    const seen = new Set();
    for (const card of doc.querySelectorAll('div.card[data-public-id]')) {
      const pid = (card.getAttribute('data-public-id') || '').trim();
      const link = card.querySelector('a.item-link[href]');
      if (!link) continue;
      const href = link.getAttribute('href') || '';
      const lm = /[?&]l=([^&#]+)/.exec(href);
      const cm = /[?&]c=([^&#]+)/.exec(href);
      if (!lm || !cm) continue;
      const parts = this.splitId(lm[1] + '~' + cm[1]);
      if (!parts) continue;
      const id = parts.l + '~' + parts.c;
      if (seen.has(id)) continue;
      seen.add(id);
      const img = card.querySelector('img.item-image[src]');
      let cover = img ? (img.getAttribute('src') || '') : '';
      if (!/^https:\/\//.test(cover)) cover = pid ? this.thumbUrl(pid) : '';
      const title = (link.getAttribute('title') || '').trim() || '视频 ' + (pid || parts.l.slice(0, 8));
      const item = { id, title, cover, coverAspect: 16 / 9 };
      // 卡片内 badge 只有时长一种（H:MM:SS 或 M:SS）。
      for (const badge of card.querySelectorAll('.item-meta-container .badge')) {
        const t = (Park.html.text(badge) || '').trim();
        if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(t)) { item.duration = t; break; }
      }
      const score = card.querySelector('.item-score');
      if (score) {
        const sm = /(\d{1,3})\s*%/.exec(Park.html.text(score) || '');
        if (sm && Number(sm[1]) <= 100) item.rating = Math.round(Number(sm[1]) * 5) / 100;
      }
      const source = card.querySelector('a.item-source');
      if (source) {
        const t = (Park.html.text(source) || '').trim();
        if (t) item.uploader = t;
      }
      items.push(item);
    }
    return items;
  },

  validCursor(cursor, base) {
    if (typeof cursor !== 'string' || !cursor) return false;
    let u;
    try { u = new URL(cursor, base); } catch (_) { return false; }
    if (!Park.url.site(this, u.href)) return false;
    const strip = (p) => p.replace(/^\/zh(?=\/)/, '').replace(/\/+$/, '');
    return strip(u.pathname) === strip(new URL(base, this.BASE).pathname);
  },

  async list(base, req) {
    req = req || {};
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    let url = base;
    if (req.cursor && this.validCursor(req.cursor, base)) url = req.cursor;
    else if (page > 1) {
      const u = new URL(base);
      u.searchParams.set('page', String(page));
      url = u.href;
    }
    const { doc, url: finalUrl } = await this.getPage(url);
    const items = this.cards(doc);
    let cursor = '';
    const next = doc.querySelector('link[rel="next"]') || doc.querySelector('a[rel="next"]');
    if (next) {
      const href = next.getAttribute('href') || '';
      let u = null;
      try { u = href ? new URL(href, this.BASE) : null; } catch (_) { u = null; }
      if (u && Park.url.site(this, u.href)) {
        const np = Number(u.searchParams.get('page') || 1);
        const cur = Number(new URL(finalUrl).searchParams.get('page') || 1);
        if (np > cur) cursor = u.href;
      }
    }
    const hasNext = !!cursor || items.length >= this.PAGE_SIZE;
    return { items, page, hasNext, ...(cursor ? { cursor } : {}) };
  },

  async feed(key, req) {
    req = req || {};
    const base = {
      popular: this.BASE + '/zh/popular',
      rating: this.BASE + '/zh/rating',
      new: this.BASE + '/zh/new',
    }[key];
    if (base) return this.list(base, req);
    if (key === 'categories') {
      const category = req.options && typeof req.options.category === 'string' ? req.options.category.trim() : '';
      if (!category) return this.list(this.BASE + '/zh/popular', req);
      if (!/^\/zh\/c\/[a-z0-9-]+$/ .test(category)) throw Park.error('CONFIG', '视频分类无效');
      return this.list(this.BASE + category, req);
    }
    throw Park.error('CONFIG', '视频列表解析失败');
  },

  async filterOptions(request) {
    if (!request || request.scope !== 'feed' || request.feed !== 'categories' || request.filter !== 'category') return [];
    const { doc } = await this.getPage(this.BASE + '/zh/popular');
    const out = [];
    const seen = new Set();
    for (const link of doc.querySelectorAll('a[href]')) {
      const m = /^(?:\/zh)?\/c\/([a-z0-9-]+)\/?$/.exec(link.getAttribute('href') || '');
      if (!m || seen.has(m[1])) continue;
      seen.add(m[1]);
      // 去掉尾部计数徽章（如“中国的 20.8万”→“中国的”）。
      const label = (Park.html.text(link) || '').replace(/\s*[\d.,]+\s*[kmb万亿]?\s*$/i, '').trim();
      out.push({ value: '/zh/c/' + m[1], label: (label || m[1]).slice(0, 60) });
      if (out.length >= 500) break;
    }
    if (!out.length) throw Park.error('PARSE', '未找到视频分类');
    return [{ value: '', label: '全部' }, ...out];
  },

  async search(req) {
    req = req || {};
    const keyword = String(req.keyword || '').trim();
    if (!keyword) return { items: [], page: 1, hasNext: false };
    const filters = req.filters && typeof req.filters === 'object' ? req.filters : {};
    const pick = (key, allowed) => {
      const v = filters[key] == null ? '' : String(filters[key]);
      if (v && !allowed.includes(v)) throw Park.error('CONFIG', '筛选参数无效');
      return v;
    };
    const qs = new URLSearchParams();
    const orderBy = pick('order_by', this.ORDER_BY);
    const duration = pick('duration', this.DURATIONS);
    const quality = pick('quality', this.QUALITIES);
    const publishDate = pick('publish_date', this.PUBLISH_DATES);
    if (orderBy) qs.set('filter[order_by]', orderBy);
    if (duration) qs.set('filter[duration]', duration);
    if (quality) qs.set('filter[quality]', quality);
    if (publishDate) qs.set('filter[advertiser_publish_date]', publishDate);
    let base = this.BASE + '/zh/search/a/' + encodeURIComponent(keyword);
    const query = qs.toString();
    if (query) base += '?' + query;
    return this.list(base, req);
  },

  contentBase(value) {
    let u;
    try { u = new URL(String(value || '')); } catch (_) { throw Park.error('CONFIG', '视频列表地址无效'); }
    if (!Park.url.site(this, u.href)) throw Park.error('CONFIG', '视频列表地址无效');
    const path = u.pathname.replace(/\/+$/, '');
    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path)) return this.BASE + path;
    if (/^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path)) return this.BASE + path;
    if (/^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) return u.href;
    throw Park.error('CONFIG', '视频列表地址无效');
  },

  async searchLink(value, req) {
    return this.list(this.contentBase(value), req || {});
  },

  async resolveContentLink(value) {
    let u;
    try { u = new URL(String(value || '')); } catch (_) { return null; }
    if (!Park.url.site(this, u.href)) return null;
    const path = u.pathname.replace(/\/+$/, '');
    if (/^\/out$/.test(path)) {
      // l 保留原始百分号编码，与列表 id 一致。
      const lm = /[?&]l=([^&#]+)/.exec(u.search || '');
      const cm = /[?&]c=([^&#]+)/.exec(u.search || '');
      if (lm && cm && this.splitId(lm[1] + '~' + cm[1])) return { type: 'work', id: lm[1] + '~' + cm[1] };
      return null;
    }
    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path) ||
        /^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path) ||
        /^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) {
      return { type: 'search', url: u.href };
    }
    return null;
  },

  async detail(id, preview) {
    const value = String(id || '');
    const parts = this.splitId(value);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');
    const pv = preview && preview.id === value && (!preview.source || preview.source === this.key) ? preview : null;
    const bin = this.payloadOf(parts.l);
    const pid = this.payloadPid(bin);
    let title = '';
    const target = this.payloadUrl(bin);
    if (target) {
      try {
        const seg = new URL(target).pathname.split('/').filter(Boolean).pop() || '';
        title = seg.replace(/^video-/, '').replace(/[-_+]+/g, ' ').replace(/\s+/g, ' ').trim();
      } catch (_) { title = ''; }
    }
    const pvTitle = pv && typeof pv.title === 'string' ? pv.title.trim() : '';
    const pvCover = pv && typeof pv.cover === 'string' && /^https:\/\//.test(pv.cover) ? pv.cover : '';
    return {
      id: value,
      title: pvTitle || title || 'Tubegalore 视频',
      cover: pvCover || (pid ? this.thumbUrl(pid) : ''),
      coverAspect: 16 / 9,
      url: this.outUrl(parts),
      authors: [],
      description: '',
      tags: [],
      chapters: null,
    };
  },

  async webVideo(id) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');
    const out = this.outUrl(parts);
    const candidates = [];
    const pushCandidate = (raw, base) => {
      try {
        const u = Park.url.parse(String(raw || ''), base);
        if (u && /^https:\/\//.test(u.href) && !candidates.includes(u.href)) candidates.push(u.href);
      } catch (_) { /* 忽略无效地址 */ }
    };
    pushCandidate(this.payloadUrl(this.payloadOf(parts.l)), this.BASE);
    try {
      // /out/ 的 302 Location 或中转页里的跳转标记作为备选播放地址。
      const r0 = await this.http.get(out, { timeout: 30000, followRedirects: false });
      const headers = r0.headers || {};
      const loc = headers.location || headers.Location || '';
      if (loc && r0.status >= 300 && r0.status < 400) pushCandidate(loc, out);
      // 传输层跟随重定向后到达最终页（200 且无 location 头）时，最终地址本身就是播放页。
      else if (typeof r0.url === 'string' && /^https:\/\//.test(r0.url) && r0.url !== out) pushCandidate(r0.url, out);
      else {
        const body = String(r0.body || '');
        const m = /<meta[^>]+http-equiv=["']?refresh["']?[^>]+url\s*=\s*["']?([^"'\s>]+)/i.exec(body);
        const t = m ? null : /<title>\s*Redirecting to\s+([^<]+?)\s*<\/title>/i.exec(body);
        const alt = (m ? m[1] : (t ? t[1] : '')).replace(/&amp;/g, '&');
        if (alt) pushCandidate(alt, out);
      }
    } catch (_) { /* /out/ 不可达时只用载荷地址 */ }
    if (!candidates.length) throw Park.error('PARSE', '播放地址解析失败');
    // 中转域（如 fhgte.com）会再跳到真实播放页（如 faphouse.com），
    // 应用内网页只放行声明域，所以逐个探测跳转链，返回最终地址并声明沿途域名。
    const domains = new Set();
    for (const cand of candidates) {
      domains.add(new URL(cand).hostname);
      let r;
      try { r = await this.http.get(cand, { timeout: 30000 }); } catch (_) { continue; }
      const fin = (r && typeof r.url === 'string' && /^https:\/\//.test(r.url)) ? r.url : '';
      if (!r.ok || !fin) continue;
      domains.add(new URL(fin).hostname);
      return { url: fin, navigationDomains: [...domains], frameDomains: [] };
    }
    // 全部探测失败（如站点拦截）时退回第一个候选地址，由应用内网页自行处理。
    return { url: candidates[0], navigationDomains: [...domains], frameDomains: [] };
  },
});

、评分、分类与搜索': '聚合成人影片站，支援熱門、評分、分類與搜尋',
      '按关键词搜索视频': '依關鍵字搜尋影片',
      '页面不存在': '頁面不存在',
      '站点请求失败': '站台請求失敗',
      '视频列表解析失败': '影片清單解析失敗',
      '播放地址解析失败': '播放位址解析失敗',
      '视频分类无效': '影片分類無效',
      '筛选参数无效': '篩選參數無效',
      '视频列表地址无效': '影片清單位址無效',
      '未找到视频分类': '找不到影片分類',
    },
    ja: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'アグリゲート型成人動画サイト。人気・評価・カテゴリ・検索に対応',
      '按关键词搜索视频': 'キーワードで動画を检索',
      '页面不存在': 'ページが見つかりません',
      '站点请求失败': 'サイトへのリクエストが失敗しました',
      '视频列表解析失败': '動画リストの解析に失敗しました',
      '播放地址解析失败': '再生アドレスの解析に失敗しました',
      '视频分类无效': '動画カテゴリが無効です',
      '筛选参数无效': 'フィルタパラメータが無効です',
      '视频列表地址无效': '動画リストのアドレスが無効です',
      '未找到视频分类': '動画カテゴリが見つかりません',
    },
    ko: {
      '聚合成人视频站，支持热门、评分、分类与搜索': '애그리게이션 성인 동영상 사이트. 인기, 평점, 분류, 검색 지원',
      '按关键词搜索视频': '키워드로 동영상을 검색',
      '页面不存在': '페이지가 없습니다',
      '站点请求失败': '사이트 요청 실패',
      '视频列表解析失败': '동영상 목록 분석 실패',
      '播放地址解析失败': '재생 주소 분석 실패',
      '视频分类无效': '동영상 분류가 잘못되었습니다',
      '筛选参数无效': '필터 매개변수가 잘못되었습니다',
      '视频列表地址无效': '동영상 목록 주소가 잘못되었습니다',
      '未找到视频分类': '동영상 분류를 찾을 수 없습니다',
    },
    en: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Aggregated adult video site with popular, rating, category and search feeds',
      '按关键词搜索视频': 'Search videos by keyword',
      '页面不存在': 'Page not found',
      '站点请求失败': 'Site request failed',
      '视频列表解析失败': 'Failed to parse video list',
      '播放地址解析失败': 'Failed to resolve playback URL',
      '视频分类无效': 'Invalid video category',
      '筛选参数无效': 'Invalid filter parameter',
      '视频列表地址无效': 'Invalid video list URL',
      '未找到视频分类': 'No video categories found',
    },
    es: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Sitio agregado de vídeos para adultos con popular, valoración, categorías y búsqueda',
      '按关键词搜索视频': 'Buscar vídeos por palabra clave',
      '页面不存在': 'Página no encontrada',
      '站点请求失败': 'La solicitud al sitio falló',
      '视频列表解析失败': 'Error al analizar la lista de vídeos',
      '播放地址解析失败': 'Error al resolver la dirección de reproducción',
      '视频分类无效': 'Categoría de vídeo no válida',
      '筛选参数无效': 'Parámetro de filtro no válido',
      '视频列表地址无效': 'Dirección de la lista de vídeos no válida',
      '未找到视频分类': 'No se encontraron categorías de vídeos',
    },
    ru: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Агрегатор взрослых видео: популярное, рейтинг, категории и поиск',
      '按关键词搜索视频': 'Поиск видео по ключевому слову',
      '页面不存在': 'Страница не найдена',
      '站点请求失败': 'Не удалось выполнить запрос к сайту',
      '视频列表解析失败': 'Не удалось разобрать список видео',
      '播放地址解析失败': 'Не удалось разобрать адрес воспроизведения',
      '视频分类无效': 'Недопустимая категория видео',
      '筛选参数无效': 'Недопустимый параметр фильтра',
      '视频列表地址无效': 'Неверный адрес списка видео',
      '未找到视频分类': 'Категории видео не найдены',
    },
    ar: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'موقع تجميعي لأفلام البالغين مع الرائج والتقييم والفئات والبحث',
      '按关键词搜索视频': 'ابحث عن مقاطع الفيديو بكلمة مفتاحية',
      '页面不存在': 'الصفحة غير موجودة',
      '站点请求失败': 'فشل طلب الموقع',
      '视频列表解析失败': 'تعذر تحليل قائمة الفيديو',
      '播放地址解析失败': 'تعذر تحليل عنوان التشغيل',
      '视频分类无效': 'فئة فيديو غير صالحة',
      '筛选参数无效': 'معامل تصفية غير صالح',
      '视频列表地址无效': 'عنوان قائمة الفيديو غير صالح',
      '未找到视频分类': 'لم يتم العثور على فئات الفيديو',
    },
  },
  key: 'tubegalore',
  name: 'Tubegalore',
  version: '0.1.1',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#E05A8A',
  description: '聚合成人视频站，支持热门、评分、分类与搜索',
  homepage: 'https://www.tubegalore.com',
  domains: ['tubegalore.com'],
  language: 'zh',
  network: { mode: 'auto', origin: 'https://www.tubegalore.com', vpnHint: true },
  imageHeaders: { Referer: 'https://www.tubegalore.com/' },
  idPattern: '^[^~]+~[0-9a-f]{16}$',
  idExample: '3AASE84gJ0mJq211ZkVIeFRwRWhLAtl3aHR0cHM6Ly93d3cuZXBvcm5lci5jb20vdmlkZW8tanVpemhIMG1XS2YvamFwYW5lc2UtYW1hdGV1ci1tYWlkLWNvc3BsYXkta3V6dS8/dHJ4PTEyMjc3MzUyOTBhZWU2OTRiODE0NzNhMjU2YmVhMTI0MjA3MTLNAXuidGMBO6dwb3B1bGFyAdkweyJhbGwiOiIiLCJvcmllbnRhdGlvbiI6InN0cmFpZ2h0IiwicHJpY2luZyI6IiJ9wM5rH5cJwM0BRKRrdXp12T1beyIxIjoiNHVZZEVXdlZOSEYifSx7IjIiOiJPM3JlbmRtQjNFOSJ9LHsiMyI6IkFrZFdqVEZ6TlhSIn1d~47fa5e0460a1f72b',
  defaultFeed: 'popular',
  feeds: [
    { key: 'popular', label: '热门视频' },
    { key: 'rating', label: '顶级评分' },
    { key: 'new', label: '新视频' },
    { key: 'categories', label: '分类', options: [{ key: 'category', label: '分类', type: 'select', default: '', dynamic: true, values: [] }] },
  ],
  searchHint: '按关键词搜索视频',
  searchFilters: [
    { key: 'order_by', label: '排序', default: '', values: [
      { value: '', label: '默认（人气）' },
      { value: 'popular', label: '人气' },
      { value: 'date', label: '日期' },
      { value: 'duration', label: '持续时间' },
      { value: 'rating', label: '评分' },
    ] },
    { key: 'duration', label: '时长', default: '', values: [
      { value: '', label: '全部' },
      { value: '60', label: '1+ 分钟' },
      { value: '300', label: '5+ 分钟' },
      { value: '600', label: '10+ 分钟' },
      { value: '1200', label: '20+ 分钟' },
      { value: '1800', label: '30+ 分钟' },
      { value: '3600', label: '60+ 分钟' },
      { value: '0-600', label: '0-10 分钟' },
      { value: '0-1200', label: '0-20 分钟' },
    ] },
    { key: 'quality', label: '画质', default: '', values: [
      { value: '', label: '全部' },
      { value: 'hd', label: '高清' },
      { value: '4k', label: '4K' },
    ] },
    { key: 'publish_date', label: '发布时间', default: '', values: [
      { value: '', label: '全部' },
      { value: '1D', label: '过去 24 小时' },
      { value: '2D', label: '过去 2 天' },
      { value: '7D', label: '过去一周' },
      { value: '1M', label: '过去一个月' },
      { value: '3M', label: '过去 3 个月' },
      { value: '1Y', label: '过去一年' },
    ] },
  ],
  BASE: 'https://www.tubegalore.com',
  PAGE_SIZE: 120,
  ORDER_BY: ['', 'popular', 'date', 'duration', 'rating'],
  DURATIONS: ['', '60', '300', '600', '1200', '1800', '3600', '0-600', '0-1200'],
  QUALITIES: ['', 'hd', '4k'],
  PUBLISH_DATES: ['', '1D', '2D', '7D', '1M', '3M', '1Y'],
  // ── HTTP 与通用解析 ────────────────────────────────────────────

  async getPage(url) {
    const r = await this.http.get(url, { timeout: 30000 });
    if (r.status === 404) throw Park.error('NOT_FOUND', '页面不存在');
    if (!r.ok) throw Park.error('HTTP', '站点请求失败', { status: r.status, url: r.url || url });
    const final = Park.url.response(this, r, url);
    return { doc: Park.html.parse(r.body), url: (final && final.href) || url };
  },

  splitId(value) {
    // l 载荷是 base64，站点会原样保留其中的 / _ - 等字符，不能再按字符白名单过滤。
    const m = /^([^~]+)~([0-9a-f]{16})$/.exec(String(value || ''));
    return m ? { l: m[1], c: m[2] } : null;
  },

  // href 里的 l 载荷是百分号编码：解码后把 -/_ 还原为 +/，
  // 再做 base64 解码得到 latin1 二进制串。
  payloadOf(l) {
    let s;
    try { s = decodeURIComponent(l); } catch (_) { s = l; }
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    try { return atob(s); } catch (_) { return ''; }
  },

  payloadUrl(bin) {
    const m = /https?:\/\/[A-Za-z0-9\-_.~:/?#\[\]@!\$&'()*+,;=%]+/.exec(bin);
    return m ? m[0] : '';
  },

  payloadPid(bin) {
    const m = /\xAB([A-Za-z0-9]{11})\x02/.exec(bin);
    return m ? m[1] : '';
  },

  thumbUrl(pid) {
    return 'https://c3.ttcache.com/thumbnail/' + pid + '/288x162/0.jpg';
  },

  outUrl(parts) {
    return this.BASE + '/out/?l=' + parts.l + '&c=' + parts.c + '&v=3&';
  },

  cards(doc) {
    const items = [];
    const seen = new Set();
    for (const card of doc.querySelectorAll('div.card[data-public-id]')) {
      const pid = (card.getAttribute('data-public-id') || '').trim();
      const link = card.querySelector('a.item-link[href]');
      if (!link) continue;
      const href = link.getAttribute('href') || '';
      const lm = /[?&]l=([^&#]+)/.exec(href);
      const cm = /[?&]c=([^&#]+)/.exec(href);
      if (!lm || !cm) continue;
      const parts = this.splitId(lm[1] + '~' + cm[1]);
      if (!parts) continue;
      const id = parts.l + '~' + parts.c;
      if (seen.has(id)) continue;
      seen.add(id);
      const img = card.querySelector('img.item-image[src]');
      let cover = img ? (img.getAttribute('src') || '') : '';
      if (!/^https:\/\//.test(cover)) cover = pid ? this.thumbUrl(pid) : '';
      const title = (link.getAttribute('title') || '').trim() || '视频 ' + (pid || parts.l.slice(0, 8));
      const item = { id, title, cover, coverAspect: 16 / 9 };
      // 卡片内 badge 只有时长一种（H:MM:SS 或 M:SS）。
      for (const badge of card.querySelectorAll('.item-meta-container .badge')) {
        const t = (Park.html.text(badge) || '').trim();
        if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(t)) { item.duration = t; break; }
      }
      const score = card.querySelector('.item-score');
      if (score) {
        const sm = /(\d{1,3})\s*%/.exec(Park.html.text(score) || '');
        if (sm && Number(sm[1]) <= 100) item.rating = Math.round(Number(sm[1]) * 5) / 100;
      }
      const source = card.querySelector('a.item-source');
      if (source) {
        const t = (Park.html.text(source) || '').trim();
        if (t) item.uploader = t;
      }
      items.push(item);
    }
    return items;
  },

  validCursor(cursor, base) {
    if (typeof cursor !== 'string' || !cursor) return false;
    let u;
    try { u = new URL(cursor, base); } catch (_) { return false; }
    if (!Park.url.site(this, u.href)) return false;
    const strip = (p) => p.replace(/^\/zh(?=\/)/, '').replace(/\/+$/, '');
    return strip(u.pathname) === strip(new URL(base, this.BASE).pathname);
  },

  async list(base, req) {
    req = req || {};
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    let url = base;
    if (req.cursor && this.validCursor(req.cursor, base)) url = req.cursor;
    else if (page > 1) {
      const u = new URL(base);
      u.searchParams.set('page', String(page));
      url = u.href;
    }
    const { doc, url: finalUrl } = await this.getPage(url);
    const items = this.cards(doc);
    let cursor = '';
    const next = doc.querySelector('link[rel="next"]') || doc.querySelector('a[rel="next"]');
    if (next) {
      const href = next.getAttribute('href') || '';
      let u = null;
      try { u = href ? new URL(href, this.BASE) : null; } catch (_) { u = null; }
      if (u && Park.url.site(this, u.href)) {
        const np = Number(u.searchParams.get('page') || 1);
        const cur = Number(new URL(finalUrl).searchParams.get('page') || 1);
        if (np > cur) cursor = u.href;
      }
    }
    const hasNext = !!cursor || items.length >= this.PAGE_SIZE;
    return { items, page, hasNext, ...(cursor ? { cursor } : {}) };
  },

  async feed(key, req) {
    req = req || {};
    const base = {
      popular: this.BASE + '/zh/popular',
      rating: this.BASE + '/zh/rating',
      new: this.BASE + '/zh/new',
    }[key];
    if (base) return this.list(base, req);
    if (key === 'categories') {
      const category = req.options && typeof req.options.category === 'string' ? req.options.category.trim() : '';
      if (!category) return this.list(this.BASE + '/zh/popular', req);
      if (!/^\/zh\/c\/[a-z0-9-]+$/ .test(category)) throw Park.error('CONFIG', '视频分类无效');
      return this.list(this.BASE + category, req);
    }
    throw Park.error('CONFIG', '视频列表解析失败');
  },

  async filterOptions(request) {
    if (!request || request.scope !== 'feed' || request.feed !== 'categories' || request.filter !== 'category') return [];
    const { doc } = await this.getPage(this.BASE + '/zh/popular');
    const out = [];
    const seen = new Set();
    for (const link of doc.querySelectorAll('a[href]')) {
      const m = /^(?:\/zh)?\/c\/([a-z0-9-]+)\/?$/.exec(link.getAttribute('href') || '');
      if (!m || seen.has(m[1])) continue;
      seen.add(m[1]);
      // 去掉尾部计数徽章（如“中国的 20.8万”→“中国的”）。
      const label = (Park.html.text(link) || '').replace(/\s*[\d.,]+\s*[kmb万亿]?\s*$/i, '').trim();
      out.push({ value: '/zh/c/' + m[1], label: (label || m[1]).slice(0, 60) });
      if (out.length >= 500) break;
    }
    if (!out.length) throw Park.error('PARSE', '未找到视频分类');
    return [{ value: '', label: '全部' }, ...out];
  },

  async search(req) {
    req = req || {};
    const keyword = String(req.keyword || '').trim();
    if (!keyword) return { items: [], page: 1, hasNext: false };
    const filters = req.filters && typeof req.filters === 'object' ? req.filters : {};
    const pick = (key, allowed) => {
      const v = filters[key] == null ? '' : String(filters[key]);
      if (v && !allowed.includes(v)) throw Park.error('CONFIG', '筛选参数无效');
      return v;
    };
    const qs = new URLSearchParams();
    const orderBy = pick('order_by', this.ORDER_BY);
    const duration = pick('duration', this.DURATIONS);
    const quality = pick('quality', this.QUALITIES);
    const publishDate = pick('publish_date', this.PUBLISH_DATES);
    if (orderBy) qs.set('filter[order_by]', orderBy);
    if (duration) qs.set('filter[duration]', duration);
    if (quality) qs.set('filter[quality]', quality);
    if (publishDate) qs.set('filter[advertiser_publish_date]', publishDate);
    let base = this.BASE + '/zh/search/a/' + encodeURIComponent(keyword);
    const query = qs.toString();
    if (query) base += '?' + query;
    return this.list(base, req);
  },

  contentBase(value) {
    let u;
    try { u = new URL(String(value || '')); } catch (_) { throw Park.error('CONFIG', '视频列表地址无效'); }
    if (!Park.url.site(this, u.href)) throw Park.error('CONFIG', '视频列表地址无效');
    const path = u.pathname.replace(/\/+$/, '');
    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path)) return this.BASE + path;
    if (/^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path)) return this.BASE + path;
    if (/^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) return u.href;
    throw Park.error('CONFIG', '视频列表地址无效');
  },

  async searchLink(value, req) {
    return this.list(this.contentBase(value), req || {});
  },

  async resolveContentLink(value) {
    let u;
    try { u = new URL(String(value || '')); } catch (_) { return null; }
    if (!Park.url.site(this, u.href)) return null;
    const path = u.pathname.replace(/\/+$/, '');
    if (/^\/out$/.test(path)) {
      // l 保留原始百分号编码，与列表 id 一致。
      const lm = /[?&]l=([^&#]+)/.exec(u.search || '');
      const cm = /[?&]c=([^&#]+)/.exec(u.search || '');
      if (lm && cm && this.splitId(lm[1] + '~' + cm[1])) return { type: 'work', id: lm[1] + '~' + cm[1] };
      return null;
    }
    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path) ||
        /^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path) ||
        /^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) {
      return { type: 'search', url: u.href };
    }
    return null;
  },

  async detail(id, preview) {
    const value = String(id || '');
    const parts = this.splitId(value);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');
    const pv = preview && preview.id === value && (!preview.source || preview.source === this.key) ? preview : null;
    const bin = this.payloadOf(parts.l);
    const pid = this.payloadPid(bin);
    let title = '';
    const target = this.payloadUrl(bin);
    if (target) {
      try {
        const seg = new URL(target).pathname.split('/').filter(Boolean).pop() || '';
        title = seg.replace(/^video-/, '').replace(/[-_+]+/g, ' ').replace(/\s+/g, ' ').trim();
      } catch (_) { title = ''; }
    }
    const pvTitle = pv && typeof pv.title === 'string' ? pv.title.trim() : '';
    const pvCover = pv && typeof pv.cover === 'string' && /^https:\/\//.test(pv.cover) ? pv.cover : '';
    return {
      id: value,
      title: pvTitle || title || 'Tubegalore 视频',
      cover: pvCover || (pid ? this.thumbUrl(pid) : ''),
      coverAspect: 16 / 9,
      url: this.outUrl(parts),
      authors: [],
      description: '',
      tags: [],
      chapters: null,
    };
  },

  async webVideo(id) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');
    const out = this.outUrl(parts);
    let href = '';
    const target = this.payloadUrl(this.payloadOf(parts.l));
    if (target) {
      const u = Park.url.parse(target, this.BASE);
      if (u) href = u.href;
    }
    if (!href) {
      // 解码失败时回退读取 /out/ 跳转：302 的 Location、跟随重定向后的
      // 最终地址、或中转页里的 meta refresh / Redirecting 标题都可以作为播放地址。
      const r = await this.http.get(out, { timeout: 30000, followRedirects: false });
      const headers = r.headers || {};
      const loc = headers.location || headers.Location || '';
      let target = '';
      if (loc && r.status >= 300 && r.status < 400) target = loc;
      else if (typeof r.url === 'string' && /^https:\/\//.test(r.url) && r.url !== out) target = r.url;
      else {
        const body = String(r.body || '');
        const m = /<meta[^>]+http-equiv=["']?refresh["']?[^>]+url\s*=\s*["']?([^"'\s>]+)/i.exec(body);
        const t = m ? null : /<title>\s*Redirecting to\s+([^<]+?)\s*<\/title>/i.exec(body);
        target = (m ? m[1] : (t ? t[1] : '')).replace(/&amp;/g, '&');
      }
      if (!target) throw Park.error('PARSE', '播放地址解析失败');
      const u = Park.url.parse(target, out);
      if (!u) throw Park.error('PARSE', '播放地址解析失败');
      href = u.href;
    }
    return { url: href, navigationDomains: [new URL(href).hostname], frameDomains: [] };
  },
});

