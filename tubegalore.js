
/*
 * Tubegalore HentaiPark source
 * Version: 0.2.2
 * Native MP4 playback for Eporner sources.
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
      '视频列表地址无效': '
/*
 * Tubegalore HentaiPark source
 * Version: 0.2.3
 * Native MP4 playback for Eporner / ABXXX / Fapcat。
 * Fapcat 原生解析失败时抛 UNSUPPORTED，由应用自动回退到 webVideo 受控网页播放。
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
      '视频列表地址无效': '影片列表位址無效',
      '未找到视频分类': '找不到影片分類',
      '无法识别外部视频来源': '無法識別外部影片來源',
      '未找到可用的 MP4 视频源': '找不到可用的 MP4 影片來源',
      '无法解析外部视频信息': '無法解析外部影片資訊',
    },
    ja: {
      '聚合成人视频站，支持热门、评分、分类与搜索': '人気・評価・カテゴリ・検索に対応する動画サイト',
      '按关键词搜索视频': 'キーワードで動画を検索',
      '页面不存在': 'ページが見つかりません',
      '站点请求失败': 'サイトへのリクエストに失敗しました',
      '视频列表解析失败': '動画リストの解析に失敗しました',
      '播放地址解析失败': '再生アドレスの解析に失敗しました',
      '视频分类无效': '動画カテゴリが無効です',
      '筛选参数无效': 'フィルタパラメータが無効です',
      '视频列表地址无效': '動画リストのアドレスが無効です',
      '未找到视频分类': '動画カテゴリが見つかりません',
      '无法识别外部视频来源': '外部動画ソースを識別できません',
      '未找到可用的 MP4 视频源': '利用可能な MP4 ソースが見つかりません',
      '无法解析外部视频信息': '外部動画情報を解析できません',
    },
    en: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Aggregated video site with popular, rating, categories and search',
      '按关键词搜索视频': 'Search videos by keyword',
      '页面不存在': 'Page not found',
      '站点请求失败': 'Site request failed',
      '视频列表解析失败': 'Failed to parse the video list',
      '播放地址解析失败': 'Failed to resolve the playback URL',
      '视频分类无效': 'Invalid video category',
      '筛选参数无效': 'Invalid filter parameter',
      '视频列表地址无效': 'Invalid video list URL',
      '未找到视频分类': 'No video categories found',
      '无法识别外部视频来源': 'Unsupported external video source',
      '未找到可用的 MP4 视频源': 'No usable MP4 source was found',
      '无法解析外部视频信息': 'Unable to parse external video information',
    },
  },

  key: 'tubegalore',
  name: 'Tubegalore',
  version: '0.2.3',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#E05A8A',
  description: '聚合成人视频站，支持热门、评分、分类与搜索',
  homepage: 'https://www.tubegalore.com',
  domains: ['tubegalore.com', 'eporner.com', 'fapcat.com', 'www.fapcat.com'],
  language: 'zh',

  network: {
    mode: 'auto',
    origin: 'https://www.tubegalore.com',
    vpnHint: true,
  },

  imageHeaders: {
    Referer: 'https://www.tubegalore.com/',
  },

  media: {
    mode: 'native',
    scope: 'session',
    origin: 'https://www.tubegalore.com',
    referrerDomains: ['eporner.com', 'abxxx.com', 'fapcat.com'],
  },

  idPattern: '^[^~]+~[0-9a-f]{16}$',

  idExample: '3AASE84gJ0mJq211ZkVIeFRwRWhLAtl3aHR0cHM6Ly93d3cuZXBvcm5lci5jb20vdmlkZW8tanVpemhIMG1XS2YvamFwYW5lc2UtYW1hdGV1ci1tYWlkLWNvc3BsYXkta3V6dS8/dHJ4PTEyMjc3MzUyOTBhZWU2OTRiODE0NzNhMjU2YmVhMTI0MjA3MTLNAXuidGMBO6dwb3B1bGFyAdkweyJhbGwiOiIiLCJvcmllbnRhdGlvbiI6InN0cmFpZ2h0IiwicHJpY2luZyI6IiJ9wM5rH5cJwM0BRKRrdXp12T1beyIxIjoiNHVZZEVXdlZOSEYifSx7IjIiOiJPM3JlbmRtQjNFOSJ9LHsiMyI6IkFrZFdqVEZ6TlhSIn1d~47fa5e0460a1f72b',

  defaultFeed: 'popular',

  feeds: [
    { key: 'popular', label: '热门视频' },
    { key: 'rating', label: '顶级评分' },
    { key: 'new', label: '新视频' },
    {
      key: 'categories',
      label: '分类',
      options: [{
        key: 'category',
        label: '分类',
        type: 'select',
        default: '',
        dynamic: true,
        values: [],
      }],
    },
  ],

  searchHint: '按关键词搜索视频',

  searchFilters: [
    {
      key: 'order_by',
      label: '排序',
      default: '',
      values: [
        { value: '', label: '默认（人气）' },
        { value: 'popular', label: '人气' },
        { value: 'date', label: '日期' },
        { value: 'duration', label: '持续时间' },
        { value: 'rating', label: '评分' },
      ],
    },
    {
      key: 'duration',
      label: '时长',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: '60', label: '1+ 分钟' },
        { value: '300', label: '5+ 分钟' },
        { value: '600', label: '10+ 分钟' },
        { value: '1200', label: '20+ 分钟' },
        { value: '1800', label: '30+ 分钟' },
        { value: '3600', label: '60+ 分钟' },
        { value: '0-600', label: '0-10 分钟' },
        { value: '0-1200', label: '0-20 分钟' },
      ],
    },
    {
      key: 'quality',
      label: '画质',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: 'hd', label: '高清' },
        { value: '4k', label: '4K' },
      ],
    },
    {
      key: 'publish_date',
      label: '发布时间',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: '1D', label: '过去 24 小时' },
        { value: '2D', label: '过去 2 天' },
        { value: '7D', label: '过去一周' },
        { value: '1M', label: '过去一个月' },
        { value: '3M', label: '过去 3 个月' },
        { value: '1Y', label: '过去一年' },
      ],
    },
  ],

  BASE: 'https://www.tubegalore.com',
  PAGE_SIZE: 120,

  ORDER_BY: ['', 'popular', 'date', 'duration', 'rating'],
  DURATIONS: ['', '60', '300', '600', '1200', '1800', '3600', '0-600', '0-1200'],
  QUALITIES: ['', 'hd', '4k'],
  PUBLISH_DATES: ['', '1D', '2D', '7D', '1M', '3M', '1Y'],

  /* ---------------- HTTP ---------------- */

  async getPage(url) {
    const res = await this.http.get(url, {
      timeout: 30000,
    });

    if (res.status === 404) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    if (!res.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: res.status,
      });
    }

    const finalUrl = Park.url.response(this, res, url);

    return {
      doc: Park.html.parse(res.body),
      url: (finalUrl && finalUrl.href) || url,
    };
  },

  /* ---------------- ID ---------------- */

  splitId(value) {
    const match = /^([^~]+)~([0-9a-f]{16})$/.exec(
      String(value || '')
    );

    return match
      ? { l: match[1], c: match[2] }
      : null;
  },

  payloadOf(value) {
    let text = String(value || '');

    try {
      text = decodeURIComponent(text);
    } catch (_) {}

    text = text.replace(/-/g, '+').replace(/_/g, '/');

    while (text.length % 4) {
      text += '=';
    }

    try {
      return atob(text);
    } catch (_) {
      return '';
    }
  },

  payloadUrl(binary) {
    const match =
      /https?:\/\/[A-Za-z0-9\-_.~:/?#\[\]@!\$&'()*+,;=%]+/
        .exec(String(binary || ''));

    return match ? match[0] : '';
  },

  payloadPid(binary) {
    const match = /\xAB([A-Za-z0-9]{11})\x02/.exec(
      String(binary || '')
    );

    return match ? match[1] : '';
  },

  thumbUrl(pid) {
    return 'https://c3.ttcache.com/thumbnail/' +
      pid + '/288x162/0.jpg';
  },

  outUrl(parts) {
    return this.BASE + '/out/?l=' + parts.l +
      '&c=' + parts.c + '&v=3&';
  },

  /* ---------------- VERIFIED UPSTREAM MEDIA ---------------- */

  mediaLink(value, base) {
    if (typeof value !== 'string' || value.length > 16384) return null;
    try {
      const u = new URL(value.trim(), base);
      return Park.url.parse(u.href, base, [u.hostname])?.href || null;
    } catch (_) { return null; }
  },

  upstreamUrl(value, domains, base, upgrade = false) {
    if (typeof value !== 'string' || value.length > 16384 ||
        /[\x00-\x20\x7f\\]/.test(value)) return null;
    try {
      const u = new URL(value, base);
      if (upgrade && u.protocol === 'http:') u.protocol = 'https:';
      if (u.protocol !== 'https:' || u.username || u.password || u.port || u.hash ||
          (domains && !domains.some(d => u.hostname === d || u.hostname.endsWith('.' + d)))) return null;
      return u.href;
    } catch (_) { return null; }
  },

  responseHeader(response, name) {
    return Object.entries(response.headers || {}).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1] || '';
  },

  async upstreamPage(url, domains) {
    const seen = new Set();
    for (let hop = 0; hop < 5; hop++) {
      url = this.upstreamUrl(url, domains);
      if (!url || seen.has(url)) throw Park.error('BLOCKED', '播放器地址无效');
      seen.add(url);
      const r = await this.http.get(url, {mode: 'native', followRedirects: false, timeout: 20000});
      if ([301, 302, 303, 307, 308].includes(r.status)) {
        url = this.upstreamUrl(this.responseHeader(r, 'location'), null, url);
        continue;
      }
      if (r.status === 404 || r.status === 410) throw Park.error('NOT_FOUND', '影片不存在');
      if (!r.ok) throw Park.error('HTTP', '成人视频请求失败', {status: r.status});
      if (String(r.body || '').length > 4 * 1024 * 1024) throw Park.error('PARSE', '影片页面过大');
      return {body: String(r.body || ''), url};
    }
    throw Park.error('BLOCKED', '播放器地址无效');
  },

  async resolveUpstreamMedia(value, headers) {
    let url = this.upstreamUrl(value, null);
    const seen = new Set();
    if (!url) return null;
    for (let hop = 0; hop < 5; hop++) {
      if (seen.has(url)) throw Park.error('BLOCKED', '播放器地址无效');
      seen.add(url);
      const r = await this.http.request({
        url, method: 'HEAD', headers, mode: 'native',
        followRedirects: false, timeout: 15000,
      });
      if ([301, 302, 303, 307, 308].includes(r.status)) {
        url = this.upstreamUrl(this.responseHeader(r, 'location'), null, url, true);
        if (!url) throw Park.error('BLOCKED', '媒体跳转地址无效');
        continue;
      }
      if (!r.ok) throw Park.error('HTTP', '媒体地址验证失败', {status: r.status});
      const type = this.responseHeader(r, 'content-type').split(';')[0].trim().toLowerCase();
      if (['application/vnd.apple.mpegurl', 'application/x-mpegurl', 'audio/mpegurl', 'audio/x-mpegurl'].includes(type)) return {url, format: 'hls'};
      if (type === 'video/mp4') return {url, format: 'mp4'};
      return null;
    }
    throw Park.error('BLOCKED', '媒体跳转次数过多');
  },

  async upstreamVariants(candidates, headers) {
    const out = [], seen = new Set();
    let failure;
    for (const entry of candidates.slice(0, 8)) {
      if (seen.has(entry.url)) continue;
      seen.add(entry.url);
      try {
        const media = await this.resolveUpstreamMedia(entry.url, headers);
        if (media && !out.some(x => x.url === media.url)) {
          const master = media.format === 'hls' && entry.format !== 'hls';
          out.push({...entry, ...media, ...(master ? {quality: 0, label: 'HLS'} : {}), headers});
        }
      } catch (e) {
        if (!['HTTP', 'NETWORK', 'TIMEOUT', 'NOT_FOUND'].includes(e.code)) throw e;
        failure ||= e;
      }
    }
    if (!out.length && failure) throw failure;
    return out;
  },

  decodeVideoFile(value) {
    if (typeof value !== 'string' || value.length > 65536) return '';
    const map = {'Ѕ':'S', 'І':'I', 'Ј':'J', 'А':'A', 'В':'B', 'Е':'E', 'К':'K', 'М':'M', 'Н':'H', 'О':'O', 'Р':'P', 'С':'C', 'Х':'X', ',':'/', '.':'+', '~':'='};
    try { return atob(value.replace(/[ЅІЈАВЕКМНОРСХ,.~]/g, c => map[c])); }
    catch (_) { return ''; }
  },

  async videoFileVariants(base, id, encoded) {
    let data;
    if (encoded) {
      try { data = JSON.parse(this.decodeVideoFile(encoded)); }
      catch (_) { throw Park.error('PARSE', '成人视频详情解析失败'); }
    } else {
      const r = await this.upstreamPage(
        base + '/api/videofile.php?video_id=' + encodeURIComponent(id) + '&lifetime=8640000',
        [new URL(base).hostname]
      );
      try { data = JSON.parse(r.body); }
      catch (_) { throw Park.error('PARSE', '成人视频详情解析失败'); }
    }
    if (!Array.isArray(data)) throw Park.error('PARSE', '成人视频详情解析失败');
    const candidates = [];
    for (const entry of data.slice(0, 16)) {
      const url = this.mediaLink(this.decodeVideoFile(entry?.video_url), base);
      const format = Array.isArray(entry?.format) ? entry.format[0] : entry?.format;
      if (!url || !['.mp4', '_hq.mp4', '_sd.mp4', '_lq.mp4'].includes(format)) continue;
      const rank = format === '_hq.mp4' ? 3 : format === '.mp4' ? 2 : 1;
      candidates.push({
        url, quality: 0, rank,
        label: format === '_hq.mp4' ? '高清' : format === '.mp4' ? 'MP4' : '标清',
      });
    }
    candidates.sort((a, b) => b.rank - a.rank);
    return this.upstreamVariants(
      candidates.map(({rank, ...entry}) => entry),
      {Referer: base + '/'}
    );
  },

  // KVS 播放器的 flashvars 里：video_url 是正片，video_alt_url /
  // video_alt_url2 是另外两档清晰度。只接受 fapcat.com 上的
  // /get_file/.../*.mp4 路径，广告 CDN（bkcdn 等）一律丢弃。
  fapcatVideoUrls(html) {
    if (typeof html !== 'string' || html.length > 4 * 1024 * 1024) return [];
    // 有些模板把引号写成 \"，先还原再匹配。
    const text = html.replace(/\\(["'])/g, '$1');
    const urls = [];
    for (const key of ['video_url', 'video_alt_url', 'video_alt_url2']) {
      const match = new RegExp(
        '\\b' + key + '["\']?\\s*:\\s*(["\'])([\\s\\S]*?)\\1', 'i'
      ).exec(text);
      if (!match) continue;
      const url = this.fapcatMediaUrl(match[2]);
      if (url && !urls.includes(url)) urls.push(url);
    }
    return urls;
  },

  fapcatMediaUrl(raw) {
    if (typeof raw !== 'string') return '';
    let value = raw
      .replace(/\\u0026/gi, '&')
      .replace(/\\u002f/gi, '/')
      .replace(/\\u003a/gi, ':')
      .replace(/\\u003d/gi, '=')
      .replace(/\\\//g, '/')
      .replace(/&amp;/gi, '&')
      .replace(/^(?:function\/\d+\/)+/i, '')
      .trim();
    if (!value) return '';
    // 有些页面把整条地址做了 percent 编码。
    if (/^(?:https?|function)%3a|^function%2f/i.test(value)) {
      try {
        value = decodeURIComponent(value);
      } catch (_) {
        return '';
      }
      value = value.replace(/^(?:function\/\d+\/)+/i, '').trim();
    }
    let url;
    try {
      url = new URL(value);
    } catch (_) {
      return '';
    }
    if (url.protocol !== 'https:' ||
        !/^(?:www\.)?fapcat\.com$/i.test(url.hostname) ||
        !/^\/get_file\/[^/]+\//.test(url.pathname) ||
        !/\.mp4\/?$/i.test(url.pathname) ||
        url.username || url.password || url.port || url.hash) return '';
    return url.href;
  },

  async fapcatVariants(pageUrl) {
    const response = await this.http.get(pageUrl.href, {
      mode: 'browser',
      timeout: 30000,
      headers: {Accept: 'text/html,application/xhtml+xml'},
    });
    if (!response.ok) {
      throw Park.error('HTTP', 'Fapcat 视频页面请求失败', {status: response.status});
    }
    const finalUrl = Park.url.response(this, response, pageUrl.href);
    const actualPageUrl = (finalUrl && finalUrl.href) || pageUrl.href;
    let actual;
    try { actual = new URL(actualPageUrl); } catch (_) {}
    if (!actual || !/^(?:www\.)?fapcat\.com$/i.test(actual.hostname)) {
      throw Park.error('BLOCKED', 'Fapcat 页面跳转到了未授权域名');
    }
    const mediaUrls = this.fapcatVideoUrls(String(response.body || ''));
    if (!mediaUrls.length) {
      throw Park.error('PARSE', 'Fapcat 页面中未找到有效的 get_file 正片地址');
    }
    return mediaUrls.map((url, index) => ({
      url,
      format: 'mp4',
      quality: 0,
      label: index === 0 ? 'MP4 原画' : 'MP4 备用',
      ...(index === 0 ? {preferred: true} : {}),
      headers: {Referer: actual.href},
    }));
  },

  /* ---------------- VIDEO LIST ---------------- */

  cards(doc) {
    const items = [];
    const seen = new Set();

    for (const card of doc.querySelectorAll(
      'div.card[data-public-id]'
    )) {
      const pid = (
        card.getAttribute('data-public-id') || ''
      ).trim();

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

      const image = card.querySelector(
        'img.item-image[src]'
      );

      let cover = image
        ? (image.getAttribute('src') || '')
        : '';

      if (cover && cover.startsWith('//')) {
        cover = 'https:' + cover;
      }

      if (!/^https:\/\//i.test(cover)) {
        cover = pid ? this.thumbUrl(pid) : '';
      }

      const title =
        (link.getAttribute('title') || '').trim() ||
        ('视频 ' + (pid || parts.l.slice(0, 8)));

      const item = {
        id,
        title,
        cover,
        coverAspect: 16 / 9,
      };

      for (const badge of card.querySelectorAll(
        '.item-meta-container .badge'
      )) {
        const duration = (
          Park.html.text(badge) || ''
        ).trim();

        if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(duration)) {
          item.duration = duration;
          break;
        }
      }

      const score = card.querySelector('.item-score');

      if (score) {
        const sm = /(\d{1,3})\s*%/.exec(
          Park.html.text(score) || ''
        );

        if (sm && Number(sm[1]) <= 100) {
          item.rating =
            Math.round(Number(sm[1]) * 5) / 100;
        }
      }

      const source = card.querySelector('a.item-source');

      if (source) {
        const uploader = (
          Park.html.text(source) || ''
        ).trim();

        if (uploader) item.uploader = uploader;
      }

      items.push(item);
    }

    return items;
  },

  validCursor(cursor, base) {
    if (typeof cursor !== 'string' || !cursor) {
      return false;
    }

    let url;

    try {
      url = new URL(cursor, base);
    } catch (_) {
      return false;
    }

    if (!Park.url.site(this, url.href)) {
      return false;
    }

    const strip = (path) =>
      path.replace(/^\/zh(?=\/)/, '').replace(/\/+$/, '');

    return strip(url.pathname) ===
      strip(new URL(base, this.BASE).pathname);
  },

  async list(base, req) {
    req = req || {};

    const page = Math.max(
      1,
      Math.floor(Number(req.page) || 1)
    );

    let url = base;

    if (req.cursor && this.validCursor(req.cursor, base)) {
      url = req.cursor;
    } else if (page > 1) {
      const pageUrl = new URL(base);

      pageUrl.searchParams.set('page', String(page));

      url = pageUrl.href;
    }

    const result = await this.getPage(url);
    const items = this.cards(result.doc);

    let cursor = '';

    const next =
      result.doc.querySelector('link[rel="next"]') ||
      result.doc.querySelector('a[rel="next"]');

    if (next) {
      const href = next.getAttribute('href') || '';

      let nextUrl = null;

      try {
        nextUrl = href
          ? new URL(href, this.BASE)
          : null;
      } catch (_) {}

      if (nextUrl && Park.url.site(this, nextUrl.href)) {
        const nextPage = Number(
          nextUrl.searchParams.get('page') || 1
        );

        const currentPage = Number(
          new URL(result.url).searchParams.get('page') || 1
        );

        if (nextPage > currentPage) {
          cursor = nextUrl.href;
        }
      }
    }

    return {
      items,
      page,
      hasNext: !!cursor || items.length >= this.PAGE_SIZE,
      ...(cursor ? { cursor } : {}),
    };
  },

  /* ---------------- FEEDS ---------------- */

  async feed(key, req) {
    req = req || {};

    const base = {
      popular: this.BASE + '/zh/popular',
      rating: this.BASE + '/zh/rating',
      new: this.BASE + '/zh/new',
    }[key];

    if (base) {
      return this.list(base, req);
    }

    if (key === 'categories') {
      const category =
        req.options &&
        typeof req.options.category === 'string'
          ? req.options.category.trim()
          : '';

      if (!category) {
        return this.list(
          this.BASE + '/zh/popular',
          req
        );
      }

      if (!/^\/zh\/c\/[a-z0-9-]+$/.test(category)) {
        throw Park.error('CONFIG', '视频分类无效');
      }

      return this.list(this.BASE + category, req);
    }

    throw Park.error('CONFIG', '视频列表解析失败');
  },

  async filterOptions(request) {
    if (
      !request ||
      request.scope !== 'feed' ||
      request.feed !== 'categories' ||
      request.filter !== 'category'
    ) {
      return [];
    }

    const result = await this.getPage(
      this.BASE + '/zh/popular'
    );

    const options = [];
    const seen = new Set();

    for (const link of result.doc.querySelectorAll('a[href]')) {
      const match =
        /^(?:\/zh)?\/c\/([a-z0-9-]+)\/?$/.exec(
          link.getAttribute('href') || ''
        );

      if (!match || seen.has(match[1])) continue;

      seen.add(match[1]);

      const label = (
        Park.html.text(link) || ''
      ).replace(
        /\s*[\d.,]+\s*[kmb万亿]?\s*$/i,
        ''
      ).trim();

      options.push({
        value: '/zh/c/' + match[1],
        label: (label || match[1]).slice(0, 60),
      });

      if (options.length >= 500) break;
    }

    if (!options.length) {
      throw Park.error('PARSE', '未找到视频分类');
    }

    return [
      { value: '', label: '全部' },
      ...options,
    ];
  },

  /* ---------------- SEARCH ---------------- */

  async search(req) {
    req = req || {};

    const keyword = String(req.keyword || '').trim();

    if (!keyword) {
      return {
        items: [],
        page: 1,
        hasNext: false,
      };
    }

    const filters =
      req.filters && typeof req.filters === 'object'
        ? req.filters
        : {};

    const pick = (key, allowed) => {
      const value = filters[key] == null
        ? ''
        : String(filters[key]);

      if (value && !allowed.includes(value)) {
        throw Park.error('CONFIG', '筛选参数无效');
      }

      return value;
    };

    const query = new URLSearchParams();

    const orderBy = pick('order_by', this.ORDER_BY);
    const duration = pick('duration', this.DURATIONS);
    const quality = pick('quality', this.QUALITIES);
    const publishDate = pick(
      'publish_date',
      this.PUBLISH_DATES
    );

    if (orderBy) {
      query.set('filter[order_by]', orderBy);
    }

    if (duration) {
      query.set('filter[duration]', duration);
    }

    if (quality) {
      query.set('filter[quality]', quality);
    }

    if (publishDate) {
      query.set(
        'filter[advertiser_publish_date]',
        publishDate
      );
    }

    let base =
      this.BASE + '/zh/search/a/' +
      encodeURIComponent(keyword);

    if (query.toString()) {
      base += '?' + query.toString();
    }

    return this.list(base, req);
  },

  contentBase(value) {
    let url;

    try {
      url = new URL(String(value || ''));
    } catch (_) {
      throw Park.error('CONFIG', '视频列表地址无效');
    }

    if (!Park.url.site(this, url.href)) {
      throw Park.error('CONFIG', '视频列表地址无效');
    }

    const path = url.pathname.replace(/\/+$/, '');

    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path)) {
      return this.BASE + path;
    }

    if (/^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path)) {
      return this.BASE + path;
    }

    if (/^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) {
      return url.href;
    }

    throw Park.error('CONFIG', '视频列表地址无效');
  },

  async searchLink(value, req) {
    return this.list(
      this.contentBase(value),
      req || {}
    );
  },

  async resolveContentLink(value) {
    let url;

    try {
      url = new URL(String(value || ''));
    } catch (_) {
      return null;
    }

    if (!Park.url.site(this, url.href)) {
      return null;
    }

    const path = url.pathname.replace(/\/+$/, '');

    if (/^\/out$/.test(path)) {
      const lm = /[?&]l=([^&#]+)/.exec(url.search || '');
      const cm = /[?&]c=([^&#]+)/.exec(url.search || '');

      if (
        lm &&
        cm &&
        this.splitId(lm[1] + '~' + cm[1])
      ) {
        return {
          type: 'work',
          id: lm[1] + '~' + cm[1],
        };
      }

      return null;
    }

    if (
      /^(?:\/zh)?\/(popular|rating|new)$/.test(path) ||
      /^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path) ||
      /^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)
    ) {
      return {
        type: 'search',
        url: url.href,
      };
    }

    return null;
  },

  /* ---------------- DETAIL ---------------- */

  async detail(id, preview) {
    const value = String(id || '');
    const parts = this.splitId(value);

    if (!parts) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    const item =
      preview &&
      preview.id === value &&
      (!preview.source || preview.source === this.key)
        ? preview
        : null;

    const binary = this.payloadOf(parts.l);
    const pid = this.payloadPid(binary);
    const sourceUrl = this.payloadUrl(binary);

    let title = '';

    if (sourceUrl) {
      try {
        const pathParts =
          new URL(sourceUrl).pathname.split('/').filter(Boolean);

        title = (pathParts[pathParts.length - 1] || '')
          .replace(/^video-/, '')
          .replace(/[-_+]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      } catch (_) {}
    }

    const previewTitle =
      item && typeof item.title === 'string'
        ? item.title.trim()
        : '';

    const previewCover =
      item &&
      typeof item.cover === 'string' &&
      /^https:\/\//i.test(item.cover)
        ? item.cover
        : '';

    return {
      id: value,
      title: previewTitle || title || 'Tubegalore 视频',
      cover: previewCover || (pid ? this.thumbUrl(pid) : ''),
      coverAspect: 16 / 9,
      url: this.outUrl(parts),
      authors: [],
      description: '',
      tags: [],
      chapters: null,
    };
  },

  /* ---------------- EPORNER NATIVE VIDEO ---------------- */

  epornerHash(hex) {
    if (!/^[0-9a-f]{32}$/i.test(hex)) {
      return '';
    }

    let result = '';

    for (let index = 0; index < 32; index += 8) {
      result += parseInt(
        hex.slice(index, index + 8),
        16
      ).toString(36);
    }

    return result;
  },

  async videos(id, episodeId) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');

    const source = this.payloadUrl(this.payloadOf(parts.l));
    let pageUrl;
    try { pageUrl = new URL(source); }
    catch (_) { throw Park.error('UNSUPPORTED', '无法识别外部视频来源'); }

    // Fapcat 页面源码的 flashvars.video_url 含动态 get_file 正片地址；
    // 去除 function/0/ 包装前缀后直接交给 Hentai-Park 原生 MP4 播放器。
    //
    // 关键：规范规定「只有插件返回 UNSUPPORTED 时才会自动回退网页播放」，
    // HTTP / NETWORK / CLOUDFLARE / PARSE / BLOCKED 都会直接把错误弹给用户。
    // Fapcat 挂着 Cloudflare，原生 HTTP 拿不到挑战页以外的内容，因此这里
    // 必须把解析失败统一降级成 UNSUPPORTED，交给 webVideo 的受控 WebView
    // 去完成人机验证，才能保证视频一定能打开。
    if (pageUrl.protocol === 'https:' &&
        /^(?:www\.)?fapcat\.com$/i.test(pageUrl.hostname)) {
      try {
        return await this.fapcatVariants(pageUrl);
      } catch (error) {
        const code = error && error.code;
        if (code === 'UNSUPPORTED') throw error;
        if (['PARSE', 'BLOCKED', 'HTTP', 'NETWORK', 'TIMEOUT', 'CLOUDFLARE'].includes(code)) {
          throw Park.error('UNSUPPORTED', '未找到可用的 MP4 视频源');
        }
        throw error;
      }
    }

    // 官方 iXXX 插件已验证 ABXXX 使用 /api/videofile.php 返回真实 MP4 候选。
    if (pageUrl.protocol === 'https:' &&
        /^(?:www\.)?abxxx\.(?:tube|com)$/i.test(pageUrl.hostname)) {
      const videoId = /^\/(?:video|videos|embed)\/(\d+)(?:\/|$)/.exec(pageUrl.pathname)?.[1];
      if (!videoId) throw Park.error('UNSUPPORTED', 'ABXXX 视频编号无效');
      const variants = await this.videoFileVariants('https://abxxx.com', videoId);
      if (!variants.length) throw Park.error('PARSE', 'ABXXX 未返回可验证的 MP4 播放地址');
      variants.sort((a, b) => b.quality - a.quality);
      variants[0].preferred = true;
      return variants;
    }

    /* Only Eporner is implemented for native MP4 playback. */
    if (
      pageUrl.protocol !== 'https:' ||
      !/(^|\.)eporner\.com$/i.test(pageUrl.hostname)
    ) {
      throw Park.error(
        'UNSUPPORTED',
        '无法识别外部视频来源'
      );
    }

    /* Fetch the actual Eporner video page. */
    const pageRes = await this.http.get(pageUrl.href, {
      timeout: 30000,
      headers: {
        Referer: 'https://www.eporner.com/',
      },
    });

    if (!pageRes.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: pageRes.status,
      });
    }

    const checkedPage = Park.url.response(
      this,
      pageRes,
      pageUrl.href
    );

    const actualPageUrl =
      (checkedPage && checkedPage.href) || pageUrl.href;

    const finalPageUrl = new URL(actualPageUrl);

    if (!/(^|\.)eporner\.com$/i.test(finalPageUrl.hostname)) {
      throw Park.error(
        'BLOCKED',
        '外部视频页面跳转到了未授权域名'
      );
    }

    const html = String(pageRes.body || '');

    /* Extract the Eporner video identifier and player hash. */
    const videoMatch =
      /\/(?:video-|hd-porn\/|embed\/)([A-Za-z0-9]+)/i
        .exec(finalPageUrl.pathname);

    const hashMatch =
      /hash\s*[:=]\s*["']([\da-f]{32})["']/i.exec(html);

    if (!videoMatch || !hashMatch) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    const hash = this.epornerHash(hashMatch[1]);

    if (!hash) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    /* Request real MP4 sources from Eporner's video endpoint. */
    const apiUrl = new URL(
      'https://www.eporner.com/xhr/video/' +
      videoMatch[1]
    );

    apiUrl.searchParams.set('hash', hash);
    apiUrl.searchParams.set('device', 'generic');
    apiUrl.searchParams.set('domain', 'www.eporner.com');
    apiUrl.searchParams.set('fallback', 'false');

    const apiRes = await this.http.get(apiUrl.href, {
      timeout: 30000,
      headers: {
        Referer: actualPageUrl,
        Accept: 'application/json, text/javascript, */*;q=0.01',
      },
    });

    if (!apiRes.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: apiRes.status,
      });
    }

    let data;

    try {
      data = JSON.parse(String(apiRes.body || ''));
    } catch (_) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    if (data && data.available === false) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    const mp4Sources =
      data &&
      data.sources &&
      data.sources.mp4;

    if (!mp4Sources || typeof mp4Sources !== 'object') {
      throw Park.error(
        'UNSUPPORTED',
        '未找到可用的 MP4 视频源'
      );
    }

    const videos = [];

    for (const formatId of Object.keys(mp4Sources)) {
      const item = mp4Sources[formatId];

      if (!item || typeof item.src !== 'string') {
        continue;
      }

      let mediaUrl;

      try {
        mediaUrl = new URL(item.src);
      } catch (_) {
        continue;
      }

      if (
        mediaUrl.protocol !== 'https:' ||
        mediaUrl.username ||
        mediaUrl.password
      ) {
        continue;
      }

      const qualityMatch = /(\d{3,4})[pP]/.exec(formatId);
      const quality = qualityMatch
        ? Number(qualityMatch[1])
        : 0;

      if (!quality) continue;

      videos.push({
        quality,
        label: quality + 'P',
        url: mediaUrl.href,
        headers: {
          Referer: actualPageUrl,
        },
      });
    }

    videos.sort((a, b) => b.quality - a.quality);

    if (!videos.length) {
      throw Park.error(
        'UNSUPPORTED',
        '未找到可用的 MP4 视频源'
      );
    }

    videos[0].preferred = true;

    return videos;
  },

  /* ---------------- WEB PLAYER FALLBACK ---------------- */

  async webVideo(id, episodeId) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');

    const sourceValue = this.payloadUrl(this.payloadOf(parts.l));
    let sourceUrl;
    try { sourceUrl = new URL(sourceValue); }
    catch (_) { throw Park.error('UNSUPPORTED', '无法识别外部视频来源'); }

    // Fapcat is protected by Cloudflare. Native HTTP cannot execute its
    // browser challenge; return the original page to HentaiPark WebView
    // instead of treating the challenge response as a failed site parser.
    if (/^(?:www\.)?fapcat\.com$/i.test(sourceUrl.hostname)) {
      return {
        url: sourceUrl.href,
        navigationDomains: ['fapcat.com', 'www.fapcat.com'],
        frameDomains: ['challenges.cloudflare.com'],
      };
    }
    const out = this.outUrl(parts);
    const candidates = [];
    const navigationDomains = new Set();
    let lastError = null;

    const safePageUrl = (value, base) => {
      if (typeof value !== 'string' || !value || value.length > 16384 ||
          /[\x00-\x20\x7f\\]/.test(value)) return null;
      try {
        const u = new URL(value, base);
        if (u.protocol !== 'https:' || u.username || u.password ||
            (u.port && u.port !== '443') || !u.hostname ||
            /^(?:localhost|.+\.localhost|.+\.local|.+\.internal|.+\.test|.+\.invalid)$/i.test(u.hostname) ||
            /^\d{1,3}(?:\.\d{1,3}){3}$/.test(u.hostname) ||
            u.hostname.includes(':')) return null;
        const checked = Park.url.parse(u.href, u.origin, [u.hostname]);
        return checked ? checked.href : null;
      } catch (_) { return null; }
    };

    const addCandidate = (value, base) => {
      const url = safePageUrl(String(value || '').trim(), base);
      if (!url || candidates.includes(url)) return;
      candidates.push(url);
      try { navigationDomains.add(new URL(url).hostname); } catch (_) {}
    };

    const header = (response, name) => {
      const headers = response && response.headers || {};
      const key = Object.keys(headers).find(k => k.toLowerCase() === name.toLowerCase());
      return key ? String(headers[key] || '') : '';
    };

    const redirectTarget = (body, doc) => {
      const meta = doc.querySelector('meta[http-equiv]');
      if (meta && /^refresh$/i.test(meta.getAttribute('http-equiv') || '')) {
        const content = meta.getAttribute('content') || '';
        const match = /url\s*=\s*['"]?([^'";]+)['"]?/i.exec(content);
        if (match) return match[1].replace(/&amp;/g, '&').trim();
      }
      const patterns = [
        /(?:window\.)?(?:top\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/i,
        /(?:window\.)?location\.(?:replace|assign)\(\s*["']([^"']+)["']\s*\)/i,
      ];
      for (const pattern of patterns) {
        const match = pattern.exec(body);
        if (match) return match[1].replace(/&amp;/g, '&').trim();
      }
      return '';
    };

    // /out/ 使用原生 HTTP 读取 Location；followRedirects:false 不支持浏览器模式。
    try {
      const response = await this.http.get(out, {
        mode: 'native',
        timeout: 15000,
        followRedirects: false,
        headers: {Referer: this.BASE + '/'},
      });
      const location = header(response, 'location');
      if ([301, 302, 303, 307, 308].includes(response.status) && location) {
        addCandidate(location, out);
      } else if (response.ok) {
        const body = String(response.body || '');
        const doc = Park.html.parse(body);
        const target = redirectTarget(body, doc);
        if (target) addCandidate(target, out);
      } else {
        lastError = Park.error('HTTP', 'Tubegalore 跳转请求失败', {status: response.status});
      }
    } catch (error) {
      lastError = error;
    }

    // /out/ 不能解析跳转时，回退到 ID 中编码的原始来源页。
    addCandidate(sourceValue, out);

    for (const initial of candidates.slice(0, 2)) {
      let current = initial;
      const visited = new Set();
      for (let hop = 0; hop < 4; hop++) {
        if (!current || visited.has(current)) break;
        visited.add(current);
        try {
          const response = await this.http.get(current, {
            mode: 'native',
            timeout: 15000,
            followRedirects: false,
            headers: {Referer: out},
          });
          const location = header(response, 'location');
          if ([301, 302, 303, 307, 308].includes(response.status)) {
            const next = safePageUrl(location, current);
            if (!next) throw Park.error('BLOCKED', '外部播放器跳转地址不安全');
            current = next;
            navigationDomains.add(new URL(current).hostname);
            continue;
          }
          if (response.status === 404 || response.status === 410) {
            throw Park.error('NOT_FOUND', '外部视频页面不存在');
          }
          if (!response.ok) {
            throw Park.error('HTTP', '外部播放器页面请求失败', {status: response.status});
          }
          const body = String(response.body || '');
          if (body.length > 4 * 1024 * 1024) {
            throw Park.error('PARSE', '外部播放器页面过大');
          }
          const finalUrl = safePageUrl(response.url || current, current) || current;
          navigationDomains.add(new URL(finalUrl).hostname);
          const doc = Park.html.parse(body);

          // 上游有时在中间页用 JS/Meta 再跳一次，继续解析，避免把过渡页当播放器页。
          const target = redirectTarget(body, doc);
          if (target) {
            const next = safePageUrl(target, finalUrl);
            if (next && !visited.has(next)) {
              current = next;
              navigationDomains.add(new URL(next).hostname);
              continue;
            }
          }

          const frameDomains = new Set();
          for (const frame of doc.querySelectorAll('iframe[src], iframe[data-src], iframe[data-lazy-src]')) {
            const src = frame.getAttribute('src') ||
              frame.getAttribute('data-src') ||
              frame.getAttribute('data-lazy-src') || '';
            const frameUrl = safePageUrl(src, finalUrl);
            if (frameUrl) frameDomains.add(new URL(frameUrl).hostname);
          }
          // 也读取播放器常见的 video/source 直连；它们只用于诊断候选，
          // 不将媒体直链误作网页主框架或 iframe 权限。
          return {
            url: finalUrl,
            navigationDomains: Array.from(navigationDomains),
            frameDomains: Array.from(frameDomains),
          };
        } catch (error) {
          lastError = error;
          break;
        }
      }
    }

    if (lastError) throw lastError;
    throw Park.error('PARSE', '无法取得上游播放器页面；请检查该视频来源是否仍有效');
  },
});
影片列表位址無效',
      '未找到视频分类': '找不到影片分類',
      '无法识别外部视频来源': '無法識別外部影片來源',
      '未找到可用的 MP4 视频源': '找不到可用的 MP4 影片來源',
      '无法解析外部视频信息': '無法解析外部影片資訊',
    },
    ja: {
      '聚合成人视频站，支持热门、评分、分类与搜索': '人気・評価・カテゴリ・検索に対応する動画サイト',
      '按关键词搜索视频': 'キーワードで動画を検索',
      '页面不存在': 'ページが見つかりません',
      '站点请求失败': 'サイトへのリクエストに失敗しました',
      '视频列表解析失败': '動画リストの解析に失敗しました',
      '播放地址解析失败': '再生アドレスの解析に失敗しました',
      '视频分类无效': '動画カテゴリが無効です',
      '筛选参数无效': 'フィルタパラメータが無効です',
      '视频列表地址无效': '動画リストのアドレスが無効です',
      '未找到视频分类': '動画カテゴリが見つかりません',
      '无法识别外部视频来源': '外部動画ソースを識別できません',
      '未找到可用的 MP4 视频源': '利用可能な MP4 ソースが見つかりません',
      '无法解析外部视频信息': '外部動画情報を解析できません',
    },
    en: {
      '聚合成人视频站，支持热门、评分、分类与搜索': 'Aggregated video site with popular, rating, categories and search',
      '按关键词搜索视频': 'Search videos by keyword',
      '页面不存在': 'Page not found',
      '站点请求失败': 'Site request failed',
      '视频列表解析失败': 'Failed to parse the video list',
      '播放地址解析失败': 'Failed to resolve the playback URL',
      '视频分类无效': 'Invalid video category',
      '筛选参数无效': 'Invalid filter parameter',
      '视频列表地址无效': 'Invalid video list URL',
      '未找到视频分类': 'No video categories found',
      '无法识别外部视频来源': 'Unsupported external video source',
      '未找到可用的 MP4 视频源': 'No usable MP4 source was found',
      '无法解析外部视频信息': 'Unable to parse external video information',
    },
  },

  key: 'tubegalore',
  name: 'Tubegalore',
  version: '0.2.2',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#E05A8A',
  description: '聚合成人视频站，支持热门、评分、分类与搜索',
  homepage: 'https://www.tubegalore.com',
  domains: ['tubegalore.com', 'eporner.com', 'fapcat.com', 'www.fapcat.com'],
  language: 'zh',

  network: {
    mode: 'auto',
    origin: 'https://www.tubegalore.com',
    vpnHint: true,
  },

  imageHeaders: {
    Referer: 'https://www.tubegalore.com/',
  },

  media: {
    mode: 'native',
    scope: 'session',
    origin: 'https://www.tubegalore.com',
    referrerDomains: ['eporner.com', 'abxxx.com', 'fapcat.com'],
  },

  idPattern: '^[^~]+~[0-9a-f]{16}$',

  idExample: '3AASE84gJ0mJq211ZkVIeFRwRWhLAtl3aHR0cHM6Ly93d3cuZXBvcm5lci5jb20vdmlkZW8tanVpemhIMG1XS2YvamFwYW5lc2UtYW1hdGV1ci1tYWlkLWNvc3BsYXkta3V6dS8/dHJ4PTEyMjc3MzUyOTBhZWU2OTRiODE0NzNhMjU2YmVhMTI0MjA3MTLNAXuidGMBO6dwb3B1bGFyAdkweyJhbGwiOiIiLCJvcmllbnRhdGlvbiI6InN0cmFpZ2h0IiwicHJpY2luZyI6IiJ9wM5rH5cJwM0BRKRrdXp12T1beyIxIjoiNHVZZEVXdlZOSEYifSx7IjIiOiJPM3JlbmRtQjNFOSJ9LHsiMyI6IkFrZFdqVEZ6TlhSIn1d~47fa5e0460a1f72b',

  defaultFeed: 'popular',

  feeds: [
    { key: 'popular', label: '热门视频' },
    { key: 'rating', label: '顶级评分' },
    { key: 'new', label: '新视频' },
    {
      key: 'categories',
      label: '分类',
      options: [{
        key: 'category',
        label: '分类',
        type: 'select',
        default: '',
        dynamic: true,
        values: [],
      }],
    },
  ],

  searchHint: '按关键词搜索视频',

  searchFilters: [
    {
      key: 'order_by',
      label: '排序',
      default: '',
      values: [
        { value: '', label: '默认（人气）' },
        { value: 'popular', label: '人气' },
        { value: 'date', label: '日期' },
        { value: 'duration', label: '持续时间' },
        { value: 'rating', label: '评分' },
      ],
    },
    {
      key: 'duration',
      label: '时长',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: '60', label: '1+ 分钟' },
        { value: '300', label: '5+ 分钟' },
        { value: '600', label: '10+ 分钟' },
        { value: '1200', label: '20+ 分钟' },
        { value: '1800', label: '30+ 分钟' },
        { value: '3600', label: '60+ 分钟' },
        { value: '0-600', label: '0-10 分钟' },
        { value: '0-1200', label: '0-20 分钟' },
      ],
    },
    {
      key: 'quality',
      label: '画质',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: 'hd', label: '高清' },
        { value: '4k', label: '4K' },
      ],
    },
    {
      key: 'publish_date',
      label: '发布时间',
      default: '',
      values: [
        { value: '', label: '全部' },
        { value: '1D', label: '过去 24 小时' },
        { value: '2D', label: '过去 2 天' },
        { value: '7D', label: '过去一周' },
        { value: '1M', label: '过去一个月' },
        { value: '3M', label: '过去 3 个月' },
        { value: '1Y', label: '过去一年' },
      ],
    },
  ],

  BASE: 'https://www.tubegalore.com',
  PAGE_SIZE: 120,

  ORDER_BY: ['', 'popular', 'date', 'duration', 'rating'],
  DURATIONS: ['', '60', '300', '600', '1200', '1800', '3600', '0-600', '0-1200'],
  QUALITIES: ['', 'hd', '4k'],
  PUBLISH_DATES: ['', '1D', '2D', '7D', '1M', '3M', '1Y'],

  /* ---------------- HTTP ---------------- */

  async getPage(url) {
    const res = await this.http.get(url, {
      timeout: 30000,
    });

    if (res.status === 404) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    if (!res.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: res.status,
      });
    }

    const finalUrl = Park.url.response(this, res, url);

    return {
      doc: Park.html.parse(res.body),
      url: (finalUrl && finalUrl.href) || url,
    };
  },

  /* ---------------- ID ---------------- */

  splitId(value) {
    const match = /^([^~]+)~([0-9a-f]{16})$/.exec(
      String(value || '')
    );

    return match
      ? { l: match[1], c: match[2] }
      : null;
  },

  payloadOf(value) {
    let text = String(value || '');

    try {
      text = decodeURIComponent(text);
    } catch (_) {}

    text = text.replace(/-/g, '+').replace(/_/g, '/');

    while (text.length % 4) {
      text += '=';
    }

    try {
      return atob(text);
    } catch (_) {
      return '';
    }
  },

  payloadUrl(binary) {
    const match =
      /https?:\/\/[A-Za-z0-9\-_.~:/?#\[\]@!\$&'()*+,;=%]+/
        .exec(String(binary || ''));

    return match ? match[0] : '';
  },

  payloadPid(binary) {
    const match = /\xAB([A-Za-z0-9]{11})\x02/.exec(
      String(binary || '')
    );

    return match ? match[1] : '';
  },

  thumbUrl(pid) {
    return 'https://c3.ttcache.com/thumbnail/' +
      pid + '/288x162/0.jpg';
  },

  outUrl(parts) {
    return this.BASE + '/out/?l=' + parts.l +
      '&c=' + parts.c + '&v=3&';
  },

  /* ---------------- VERIFIED UPSTREAM MEDIA ---------------- */

  mediaLink(value, base) {
    if (typeof value !== 'string' || value.length > 16384) return null;
    try {
      const u = new URL(value.trim(), base);
      return Park.url.parse(u.href, base, [u.hostname])?.href || null;
    } catch (_) { return null; }
  },

  upstreamUrl(value, domains, base, upgrade = false) {
    if (typeof value !== 'string' || value.length > 16384 ||
        /[\x00-\x20\x7f\\]/.test(value)) return null;
    try {
      const u = new URL(value, base);
      if (upgrade && u.protocol === 'http:') u.protocol = 'https:';
      if (u.protocol !== 'https:' || u.username || u.password || u.port || u.hash ||
          (domains && !domains.some(d => u.hostname === d || u.hostname.endsWith('.' + d)))) return null;
      return u.href;
    } catch (_) { return null; }
  },

  responseHeader(response, name) {
    return Object.entries(response.headers || {}).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1] || '';
  },

  async upstreamPage(url, domains) {
    const seen = new Set();
    for (let hop = 0; hop < 5; hop++) {
      url = this.upstreamUrl(url, domains);
      if (!url || seen.has(url)) throw Park.error('BLOCKED', '播放器地址无效');
      seen.add(url);
      const r = await this.http.get(url, {mode: 'native', followRedirects: false, timeout: 20000});
      if ([301, 302, 303, 307, 308].includes(r.status)) {
        url = this.upstreamUrl(this.responseHeader(r, 'location'), null, url);
        continue;
      }
      if (r.status === 404 || r.status === 410) throw Park.error('NOT_FOUND', '影片不存在');
      if (!r.ok) throw Park.error('HTTP', '成人视频请求失败', {status: r.status});
      if (String(r.body || '').length > 4 * 1024 * 1024) throw Park.error('PARSE', '影片页面过大');
      return {body: String(r.body || ''), url};
    }
    throw Park.error('BLOCKED', '播放器地址无效');
  },

  async resolveUpstreamMedia(value, headers) {
    let url = this.upstreamUrl(value, null);
    const seen = new Set();
    if (!url) return null;
    for (let hop = 0; hop < 5; hop++) {
      if (seen.has(url)) throw Park.error('BLOCKED', '播放器地址无效');
      seen.add(url);
      const r = await this.http.request({
        url, method: 'HEAD', headers, mode: 'native',
        followRedirects: false, timeout: 15000,
      });
      if ([301, 302, 303, 307, 308].includes(r.status)) {
        url = this.upstreamUrl(this.responseHeader(r, 'location'), null, url, true);
        if (!url) throw Park.error('BLOCKED', '媒体跳转地址无效');
        continue;
      }
      if (!r.ok) throw Park.error('HTTP', '媒体地址验证失败', {status: r.status});
      const type = this.responseHeader(r, 'content-type').split(';')[0].trim().toLowerCase();
      if (['application/vnd.apple.mpegurl', 'application/x-mpegurl', 'audio/mpegurl', 'audio/x-mpegurl'].includes(type)) return {url, format: 'hls'};
      if (type === 'video/mp4') return {url, format: 'mp4'};
      return null;
    }
    throw Park.error('BLOCKED', '媒体跳转次数过多');
  },

  async upstreamVariants(candidates, headers) {
    const out = [], seen = new Set();
    let failure;
    for (const entry of candidates.slice(0, 8)) {
      if (seen.has(entry.url)) continue;
      seen.add(entry.url);
      try {
        const media = await this.resolveUpstreamMedia(entry.url, headers);
        if (media && !out.some(x => x.url === media.url)) {
          const master = media.format === 'hls' && entry.format !== 'hls';
          out.push({...entry, ...media, ...(master ? {quality: 0, label: 'HLS'} : {}), headers});
        }
      } catch (e) {
        if (!['HTTP', 'NETWORK', 'TIMEOUT', 'NOT_FOUND'].includes(e.code)) throw e;
        failure ||= e;
      }
    }
    if (!out.length && failure) throw failure;
    return out;
  },

  decodeVideoFile(value) {
    if (typeof value !== 'string' || value.length > 65536) return '';
    const map = {'Ѕ':'S', 'І':'I', 'Ј':'J', 'А':'A', 'В':'B', 'Е':'E', 'К':'K', 'М':'M', 'Н':'H', 'О':'O', 'Р':'P', 'С':'C', 'Х':'X', ',':'/', '.':'+', '~':'='};
    try { return atob(value.replace(/[ЅІЈАВЕКМНОРСХ,.~]/g, c => map[c])); }
    catch (_) { return ''; }
  },

  async videoFileVariants(base, id, encoded) {
    let data;
    if (encoded) {
      try { data = JSON.parse(this.decodeVideoFile(encoded)); }
      catch (_) { throw Park.error('PARSE', '成人视频详情解析失败'); }
    } else {
      const r = await this.upstreamPage(
        base + '/api/videofile.php?video_id=' + encodeURIComponent(id) + '&lifetime=8640000',
        [new URL(base).hostname]
      );
      try { data = JSON.parse(r.body); }
      catch (_) { throw Park.error('PARSE', '成人视频详情解析失败'); }
    }
    if (!Array.isArray(data)) throw Park.error('PARSE', '成人视频详情解析失败');
    const candidates = [];
    for (const entry of data.slice(0, 16)) {
      const url = this.mediaLink(this.decodeVideoFile(entry?.video_url), base);
      const format = Array.isArray(entry?.format) ? entry.format[0] : entry?.format;
      if (!url || !['.mp4', '_hq.mp4', '_sd.mp4', '_lq.mp4'].includes(format)) continue;
      const rank = format === '_hq.mp4' ? 3 : format === '.mp4' ? 2 : 1;
      candidates.push({
        url, quality: 0, rank,
        label: format === '_hq.mp4' ? '高清' : format === '.mp4' ? 'MP4' : '标清',
      });
    }
    candidates.sort((a, b) => b.rank - a.rank);
    return this.upstreamVariants(
      candidates.map(({rank, ...entry}) => entry),
      {Referer: base + '/'}
    );
  },

  fapcatVideoUrl(html) {
    if (typeof html !== 'string' || html.length > 4 * 1024 * 1024) return '';
    const match = /\bvideo_url\s*:\s*(['"])([\s\S]*?)\1/i.exec(html);
    if (!match) return '';
    let value = match[2]
      .replace(/\\\//g, '/')
      .replace(/&amp;/gi, '&')
      .trim();
    value = value.replace(/^function\/\d+\//i, '');
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' ||
          !/^(?:www\.)?fapcat\.com$/i.test(url.hostname) ||
          !/^\/get_file\/\d+\//.test(url.pathname) ||
          !/\.mp4\/?$/i.test(url.pathname) ||
          url.username || url.password || url.port || url.hash) return '';
      return url.href;
    } catch (_) {
      return '';
    }
  },

  async fapcatVariants(pageUrl) {
    const response = await this.http.get(pageUrl.href, {
      mode: 'browser',
      timeout: 30000,
      headers: {Accept: 'text/html,application/xhtml+xml'},
    });
    if (!response.ok) {
      throw Park.error('HTTP', 'Fapcat 视频页面请求失败', {status: response.status});
    }
    const finalUrl = Park.url.response(this, response, pageUrl.href);
    const actualPageUrl = (finalUrl && finalUrl.href) || pageUrl.href;
    let actual;
    try { actual = new URL(actualPageUrl); } catch (_) {}
    if (!actual || !/^(?:www\.)?fapcat\.com$/i.test(actual.hostname)) {
      throw Park.error('BLOCKED', 'Fapcat 页面跳转到了未授权域名');
    }
    const mediaUrl = this.fapcatVideoUrl(String(response.body || ''));
    if (!mediaUrl) {
      throw Park.error('PARSE', 'Fapcat 页面中未找到有效的 get_file 正片地址');
    }
    return [{
      url: mediaUrl,
      format: 'mp4',
      quality: 0,
      label: 'MP4 原画',
      preferred: true,
      headers: {Referer: actual.href},
    }];
  },

  /* ---------------- VIDEO LIST ---------------- */

  cards(doc) {
    const items = [];
    const seen = new Set();

    for (const card of doc.querySelectorAll(
      'div.card[data-public-id]'
    )) {
      const pid = (
        card.getAttribute('data-public-id') || ''
      ).trim();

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

      const image = card.querySelector(
        'img.item-image[src]'
      );

      let cover = image
        ? (image.getAttribute('src') || '')
        : '';

      if (cover && cover.startsWith('//')) {
        cover = 'https:' + cover;
      }

      if (!/^https:\/\//i.test(cover)) {
        cover = pid ? this.thumbUrl(pid) : '';
      }

      const title =
        (link.getAttribute('title') || '').trim() ||
        ('视频 ' + (pid || parts.l.slice(0, 8)));

      const item = {
        id,
        title,
        cover,
        coverAspect: 16 / 9,
      };

      for (const badge of card.querySelectorAll(
        '.item-meta-container .badge'
      )) {
        const duration = (
          Park.html.text(badge) || ''
        ).trim();

        if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(duration)) {
          item.duration = duration;
          break;
        }
      }

      const score = card.querySelector('.item-score');

      if (score) {
        const sm = /(\d{1,3})\s*%/.exec(
          Park.html.text(score) || ''
        );

        if (sm && Number(sm[1]) <= 100) {
          item.rating =
            Math.round(Number(sm[1]) * 5) / 100;
        }
      }

      const source = card.querySelector('a.item-source');

      if (source) {
        const uploader = (
          Park.html.text(source) || ''
        ).trim();

        if (uploader) item.uploader = uploader;
      }

      items.push(item);
    }

    return items;
  },

  validCursor(cursor, base) {
    if (typeof cursor !== 'string' || !cursor) {
      return false;
    }

    let url;

    try {
      url = new URL(cursor, base);
    } catch (_) {
      return false;
    }

    if (!Park.url.site(this, url.href)) {
      return false;
    }

    const strip = (path) =>
      path.replace(/^\/zh(?=\/)/, '').replace(/\/+$/, '');

    return strip(url.pathname) ===
      strip(new URL(base, this.BASE).pathname);
  },

  async list(base, req) {
    req = req || {};

    const page = Math.max(
      1,
      Math.floor(Number(req.page) || 1)
    );

    let url = base;

    if (req.cursor && this.validCursor(req.cursor, base)) {
      url = req.cursor;
    } else if (page > 1) {
      const pageUrl = new URL(base);

      pageUrl.searchParams.set('page', String(page));

      url = pageUrl.href;
    }

    const result = await this.getPage(url);
    const items = this.cards(result.doc);

    let cursor = '';

    const next =
      result.doc.querySelector('link[rel="next"]') ||
      result.doc.querySelector('a[rel="next"]');

    if (next) {
      const href = next.getAttribute('href') || '';

      let nextUrl = null;

      try {
        nextUrl = href
          ? new URL(href, this.BASE)
          : null;
      } catch (_) {}

      if (nextUrl && Park.url.site(this, nextUrl.href)) {
        const nextPage = Number(
          nextUrl.searchParams.get('page') || 1
        );

        const currentPage = Number(
          new URL(result.url).searchParams.get('page') || 1
        );

        if (nextPage > currentPage) {
          cursor = nextUrl.href;
        }
      }
    }

    return {
      items,
      page,
      hasNext: !!cursor || items.length >= this.PAGE_SIZE,
      ...(cursor ? { cursor } : {}),
    };
  },

  /* ---------------- FEEDS ---------------- */

  async feed(key, req) {
    req = req || {};

    const base = {
      popular: this.BASE + '/zh/popular',
      rating: this.BASE + '/zh/rating',
      new: this.BASE + '/zh/new',
    }[key];

    if (base) {
      return this.list(base, req);
    }

    if (key === 'categories') {
      const category =
        req.options &&
        typeof req.options.category === 'string'
          ? req.options.category.trim()
          : '';

      if (!category) {
        return this.list(
          this.BASE + '/zh/popular',
          req
        );
      }

      if (!/^\/zh\/c\/[a-z0-9-]+$/.test(category)) {
        throw Park.error('CONFIG', '视频分类无效');
      }

      return this.list(this.BASE + category, req);
    }

    throw Park.error('CONFIG', '视频列表解析失败');
  },

  async filterOptions(request) {
    if (
      !request ||
      request.scope !== 'feed' ||
      request.feed !== 'categories' ||
      request.filter !== 'category'
    ) {
      return [];
    }

    const result = await this.getPage(
      this.BASE + '/zh/popular'
    );

    const options = [];
    const seen = new Set();

    for (const link of result.doc.querySelectorAll('a[href]')) {
      const match =
        /^(?:\/zh)?\/c\/([a-z0-9-]+)\/?$/.exec(
          link.getAttribute('href') || ''
        );

      if (!match || seen.has(match[1])) continue;

      seen.add(match[1]);

      const label = (
        Park.html.text(link) || ''
      ).replace(
        /\s*[\d.,]+\s*[kmb万亿]?\s*$/i,
        ''
      ).trim();

      options.push({
        value: '/zh/c/' + match[1],
        label: (label || match[1]).slice(0, 60),
      });

      if (options.length >= 500) break;
    }

    if (!options.length) {
      throw Park.error('PARSE', '未找到视频分类');
    }

    return [
      { value: '', label: '全部' },
      ...options,
    ];
  },

  /* ---------------- SEARCH ---------------- */

  async search(req) {
    req = req || {};

    const keyword = String(req.keyword || '').trim();

    if (!keyword) {
      return {
        items: [],
        page: 1,
        hasNext: false,
      };
    }

    const filters =
      req.filters && typeof req.filters === 'object'
        ? req.filters
        : {};

    const pick = (key, allowed) => {
      const value = filters[key] == null
        ? ''
        : String(filters[key]);

      if (value && !allowed.includes(value)) {
        throw Park.error('CONFIG', '筛选参数无效');
      }

      return value;
    };

    const query = new URLSearchParams();

    const orderBy = pick('order_by', this.ORDER_BY);
    const duration = pick('duration', this.DURATIONS);
    const quality = pick('quality', this.QUALITIES);
    const publishDate = pick(
      'publish_date',
      this.PUBLISH_DATES
    );

    if (orderBy) {
      query.set('filter[order_by]', orderBy);
    }

    if (duration) {
      query.set('filter[duration]', duration);
    }

    if (quality) {
      query.set('filter[quality]', quality);
    }

    if (publishDate) {
      query.set(
        'filter[advertiser_publish_date]',
        publishDate
      );
    }

    let base =
      this.BASE + '/zh/search/a/' +
      encodeURIComponent(keyword);

    if (query.toString()) {
      base += '?' + query.toString();
    }

    return this.list(base, req);
  },

  contentBase(value) {
    let url;

    try {
      url = new URL(String(value || ''));
    } catch (_) {
      throw Park.error('CONFIG', '视频列表地址无效');
    }

    if (!Park.url.site(this, url.href)) {
      throw Park.error('CONFIG', '视频列表地址无效');
    }

    const path = url.pathname.replace(/\/+$/, '');

    if (/^(?:\/zh)?\/(popular|rating|new)$/.test(path)) {
      return this.BASE + path;
    }

    if (/^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path)) {
      return this.BASE + path;
    }

    if (/^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)) {
      return url.href;
    }

    throw Park.error('CONFIG', '视频列表地址无效');
  },

  async searchLink(value, req) {
    return this.list(
      this.contentBase(value),
      req || {}
    );
  },

  async resolveContentLink(value) {
    let url;

    try {
      url = new URL(String(value || ''));
    } catch (_) {
      return null;
    }

    if (!Park.url.site(this, url.href)) {
      return null;
    }

    const path = url.pathname.replace(/\/+$/, '');

    if (/^\/out$/.test(path)) {
      const lm = /[?&]l=([^&#]+)/.exec(url.search || '');
      const cm = /[?&]c=([^&#]+)/.exec(url.search || '');

      if (
        lm &&
        cm &&
        this.splitId(lm[1] + '~' + cm[1])
      ) {
        return {
          type: 'work',
          id: lm[1] + '~' + cm[1],
        };
      }

      return null;
    }

    if (
      /^(?:\/zh)?\/(popular|rating|new)$/.test(path) ||
      /^(?:\/zh)?\/(c|pornstar|source)\/[^/]+$/.test(path) ||
      /^(?:\/zh)?\/search\/(a\/)?[^/]+$/.test(path)
    ) {
      return {
        type: 'search',
        url: url.href,
      };
    }

    return null;
  },

  /* ---------------- DETAIL ---------------- */

  async detail(id, preview) {
    const value = String(id || '');
    const parts = this.splitId(value);

    if (!parts) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    const item =
      preview &&
      preview.id === value &&
      (!preview.source || preview.source === this.key)
        ? preview
        : null;

    const binary = this.payloadOf(parts.l);
    const pid = this.payloadPid(binary);
    const sourceUrl = this.payloadUrl(binary);

    let title = '';

    if (sourceUrl) {
      try {
        const pathParts =
          new URL(sourceUrl).pathname.split('/').filter(Boolean);

        title = (pathParts[pathParts.length - 1] || '')
          .replace(/^video-/, '')
          .replace(/[-_+]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      } catch (_) {}
    }

    const previewTitle =
      item && typeof item.title === 'string'
        ? item.title.trim()
        : '';

    const previewCover =
      item &&
      typeof item.cover === 'string' &&
      /^https:\/\//i.test(item.cover)
        ? item.cover
        : '';

    return {
      id: value,
      title: previewTitle || title || 'Tubegalore 视频',
      cover: previewCover || (pid ? this.thumbUrl(pid) : ''),
      coverAspect: 16 / 9,
      url: this.outUrl(parts),
      authors: [],
      description: '',
      tags: [],
      chapters: null,
    };
  },

  /* ---------------- EPORNER NATIVE VIDEO ---------------- */

  epornerHash(hex) {
    if (!/^[0-9a-f]{32}$/i.test(hex)) {
      return '';
    }

    let result = '';

    for (let index = 0; index < 32; index += 8) {
      result += parseInt(
        hex.slice(index, index + 8),
        16
      ).toString(36);
    }

    return result;
  },

  async videos(id, episodeId) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');

    const source = this.payloadUrl(this.payloadOf(parts.l));
    let pageUrl;
    try { pageUrl = new URL(source); }
    catch (_) { throw Park.error('UNSUPPORTED', '无法识别外部视频来源'); }

    // Fapcat 页面源码的 flashvars.video_url 含动态 get_file 正片地址；
    // 去除 function/0/ 包装前缀后直接交给 Hentai-Park 原生 MP4 播放器。
    if (pageUrl.protocol === 'https:' &&
        /^(?:www\.)?fapcat\.com$/i.test(pageUrl.hostname)) {
      return this.fapcatVariants(pageUrl);
    }

    // 官方 iXXX 插件已验证 ABXXX 使用 /api/videofile.php 返回真实 MP4 候选。
    if (pageUrl.protocol === 'https:' &&
        /^(?:www\.)?abxxx\.(?:tube|com)$/i.test(pageUrl.hostname)) {
      const videoId = /^\/(?:video|videos|embed)\/(\d+)(?:\/|$)/.exec(pageUrl.pathname)?.[1];
      if (!videoId) throw Park.error('UNSUPPORTED', 'ABXXX 视频编号无效');
      const variants = await this.videoFileVariants('https://abxxx.com', videoId);
      if (!variants.length) throw Park.error('PARSE', 'ABXXX 未返回可验证的 MP4 播放地址');
      variants.sort((a, b) => b.quality - a.quality);
      variants[0].preferred = true;
      return variants;
    }

    /* Only Eporner is implemented for native MP4 playback. */
    if (
      pageUrl.protocol !== 'https:' ||
      !/(^|\.)eporner\.com$/i.test(pageUrl.hostname)
    ) {
      throw Park.error(
        'UNSUPPORTED',
        '无法识别外部视频来源'
      );
    }

    /* Fetch the actual Eporner video page. */
    const pageRes = await this.http.get(pageUrl.href, {
      timeout: 30000,
      headers: {
        Referer: 'https://www.eporner.com/',
      },
    });

    if (!pageRes.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: pageRes.status,
      });
    }

    const checkedPage = Park.url.response(
      this,
      pageRes,
      pageUrl.href
    );

    const actualPageUrl =
      (checkedPage && checkedPage.href) || pageUrl.href;

    const finalPageUrl = new URL(actualPageUrl);

    if (!/(^|\.)eporner\.com$/i.test(finalPageUrl.hostname)) {
      throw Park.error(
        'BLOCKED',
        '外部视频页面跳转到了未授权域名'
      );
    }

    const html = String(pageRes.body || '');

    /* Extract the Eporner video identifier and player hash. */
    const videoMatch =
      /\/(?:video-|hd-porn\/|embed\/)([A-Za-z0-9]+)/i
        .exec(finalPageUrl.pathname);

    const hashMatch =
      /hash\s*[:=]\s*["']([\da-f]{32})["']/i.exec(html);

    if (!videoMatch || !hashMatch) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    const hash = this.epornerHash(hashMatch[1]);

    if (!hash) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    /* Request real MP4 sources from Eporner's video endpoint. */
    const apiUrl = new URL(
      'https://www.eporner.com/xhr/video/' +
      videoMatch[1]
    );

    apiUrl.searchParams.set('hash', hash);
    apiUrl.searchParams.set('device', 'generic');
    apiUrl.searchParams.set('domain', 'www.eporner.com');
    apiUrl.searchParams.set('fallback', 'false');

    const apiRes = await this.http.get(apiUrl.href, {
      timeout: 30000,
      headers: {
        Referer: actualPageUrl,
        Accept: 'application/json, text/javascript, */*;q=0.01',
      },
    });

    if (!apiRes.ok) {
      throw Park.error('HTTP', '站点请求失败', {
        status: apiRes.status,
      });
    }

    let data;

    try {
      data = JSON.parse(String(apiRes.body || ''));
    } catch (_) {
      throw Park.error(
        'PARSE',
        '无法解析外部视频信息'
      );
    }

    if (data && data.available === false) {
      throw Park.error('NOT_FOUND', '页面不存在');
    }

    const mp4Sources =
      data &&
      data.sources &&
      data.sources.mp4;

    if (!mp4Sources || typeof mp4Sources !== 'object') {
      throw Park.error(
        'UNSUPPORTED',
        '未找到可用的 MP4 视频源'
      );
    }

    const videos = [];

    for (const formatId of Object.keys(mp4Sources)) {
      const item = mp4Sources[formatId];

      if (!item || typeof item.src !== 'string') {
        continue;
      }

      let mediaUrl;

      try {
        mediaUrl = new URL(item.src);
      } catch (_) {
        continue;
      }

      if (
        mediaUrl.protocol !== 'https:' ||
        mediaUrl.username ||
        mediaUrl.password
      ) {
        continue;
      }

      const qualityMatch = /(\d{3,4})[pP]/.exec(formatId);
      const quality = qualityMatch
        ? Number(qualityMatch[1])
        : 0;

      if (!quality) continue;

      videos.push({
        quality,
        label: quality + 'P',
        url: mediaUrl.href,
        headers: {
          Referer: actualPageUrl,
        },
      });
    }

    videos.sort((a, b) => b.quality - a.quality);

    if (!videos.length) {
      throw Park.error(
        'UNSUPPORTED',
        '未找到可用的 MP4 视频源'
      );
    }

    videos[0].preferred = true;

    return videos;
  },

  /* ---------------- WEB PLAYER FALLBACK ---------------- */

  async webVideo(id, episodeId) {
    const parts = this.splitId(id);
    if (!parts) throw Park.error('NOT_FOUND', '页面不存在');

    const sourceValue = this.payloadUrl(this.payloadOf(parts.l));
    let sourceUrl;
    try { sourceUrl = new URL(sourceValue); }
    catch (_) { throw Park.error('UNSUPPORTED', '无法识别外部视频来源'); }

    // Fapcat is protected by Cloudflare. Native HTTP cannot execute its
    // browser challenge; return the original page to HentaiPark WebView
    // instead of treating the challenge response as a failed site parser.
    if (/^(?:www\.)?fapcat\.com$/i.test(sourceUrl.hostname)) {
      return {
        url: sourceUrl.href,
        navigationDomains: ['fapcat.com', 'www.fapcat.com'],
        frameDomains: ['challenges.cloudflare.com'],
      };
    }
    const out = this.outUrl(parts);
    const candidates = [];
    const navigationDomains = new Set();
    let lastError = null;

    const safePageUrl = (value, base) => {
      if (typeof value !== 'string' || !value || value.length > 16384 ||
          /[\x00-\x20\x7f\\]/.test(value)) return null;
      try {
        const u = new URL(value, base);
        if (u.protocol !== 'https:' || u.username || u.password ||
            (u.port && u.port !== '443') || !u.hostname ||
            /^(?:localhost|.+\.localhost|.+\.local|.+\.internal|.+\.test|.+\.invalid)$/i.test(u.hostname) ||
            /^\d{1,3}(?:\.\d{1,3}){3}$/.test(u.hostname) ||
            u.hostname.includes(':')) return null;
        const checked = Park.url.parse(u.href, u.origin, [u.hostname]);
        return checked ? checked.href : null;
      } catch (_) { return null; }
    };

    const addCandidate = (value, base) => {
      const url = safePageUrl(String(value || '').trim(), base);
      if (!url || candidates.includes(url)) return;
      candidates.push(url);
      try { navigationDomains.add(new URL(url).hostname); } catch (_) {}
    };

    const header = (response, name) => {
      const headers = response && response.headers || {};
      const key = Object.keys(headers).find(k => k.toLowerCase() === name.toLowerCase());
      return key ? String(headers[key] || '') : '';
    };

    const redirectTarget = (body, doc) => {
      const meta = doc.querySelector('meta[http-equiv]');
      if (meta && /^refresh$/i.test(meta.getAttribute('http-equiv') || '')) {
        const content = meta.getAttribute('content') || '';
        const match = /url\s*=\s*['"]?([^'";]+)['"]?/i.exec(content);
        if (match) return match[1].replace(/&amp;/g, '&').trim();
      }
      const patterns = [
        /(?:window\.)?(?:top\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/i,
        /(?:window\.)?location\.(?:replace|assign)\(\s*["']([^"']+)["']\s*\)/i,
      ];
      for (const pattern of patterns) {
        const match = pattern.exec(body);
        if (match) return match[1].replace(/&amp;/g, '&').trim();
      }
      return '';
    };

    // /out/ 使用原生 HTTP 读取 Location；followRedirects:false 不支持浏览器模式。
    try {
      const response = await this.http.get(out, {
        mode: 'native',
        timeout: 15000,
        followRedirects: false,
        headers: {Referer: this.BASE + '/'},
      });
      const location = header(response, 'location');
      if ([301, 302, 303, 307, 308].includes(response.status) && location) {
        addCandidate(location, out);
      } else if (response.ok) {
        const body = String(response.body || '');
        const doc = Park.html.parse(body);
        const target = redirectTarget(body, doc);
        if (target) addCandidate(target, out);
      } else {
        lastError = Park.error('HTTP', 'Tubegalore 跳转请求失败', {status: response.status});
      }
    } catch (error) {
      lastError = error;
    }

    // /out/ 不能解析跳转时，回退到 ID 中编码的原始来源页。
    addCandidate(sourceValue, out);

    for (const initial of candidates.slice(0, 2)) {
      let current = initial;
      const visited = new Set();
      for (let hop = 0; hop < 4; hop++) {
        if (!current || visited.has(current)) break;
        visited.add(current);
        try {
          const response = await this.http.get(current, {
            mode: 'native',
            timeout: 15000,
            followRedirects: false,
            headers: {Referer: out},
          });
          const location = header(response, 'location');
          if ([301, 302, 303, 307, 308].includes(response.status)) {
            const next = safePageUrl(location, current);
            if (!next) throw Park.error('BLOCKED', '外部播放器跳转地址不安全');
            current = next;
            navigationDomains.add(new URL(current).hostname);
            continue;
          }
          if (response.status === 404 || response.status === 410) {
            throw Park.error('NOT_FOUND', '外部视频页面不存在');
          }
          if (!response.ok) {
            throw Park.error('HTTP', '外部播放器页面请求失败', {status: response.status});
          }
          const body = String(response.body || '');
          if (body.length > 4 * 1024 * 1024) {
            throw Park.error('PARSE', '外部播放器页面过大');
          }
          const finalUrl = safePageUrl(response.url || current, current) || current;
          navigationDomains.add(new URL(finalUrl).hostname);
          const doc = Park.html.parse(body);

          // 上游有时在中间页用 JS/Meta 再跳一次，继续解析，避免把过渡页当播放器页。
          const target = redirectTarget(body, doc);
          if (target) {
            const next = safePageUrl(target, finalUrl);
            if (next && !visited.has(next)) {
              current = next;
              navigationDomains.add(new URL(next).hostname);
              continue;
            }
          }

          const frameDomains = new Set();
          for (const frame of doc.querySelectorAll('iframe[src], iframe[data-src], iframe[data-lazy-src]')) {
            const src = frame.getAttribute('src') ||
              frame.getAttribute('data-src') ||
              frame.getAttribute('data-lazy-src') || '';
            const frameUrl = safePageUrl(src, finalUrl);
            if (frameUrl) frameDomains.add(new URL(frameUrl).hostname);
          }
          // 也读取播放器常见的 video/source 直连；它们只用于诊断候选，
          // 不将媒体直链误作网页主框架或 iframe 权限。
          return {
            url: finalUrl,
            navigationDomains: Array.from(navigationDomains),
            frameDomains: Array.from(frameDomains),
          };
        } catch (error) {
          lastError = error;
          break;
        }
      }
    }

    if (lastError) throw lastError;
    throw Park.error('PARSE', '无法取得上游播放器页面；请检查该视频来源是否仍有效');
  },
});
