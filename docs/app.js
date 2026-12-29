/* 风栖四时 · 静态发布页交互
 * 无依赖、无外网请求；file:// 直接打开也能工作。
 */
(function () {
  'use strict';

  var cfg = window.FENGQI_SITE_CONFIG || {};
  var params = new URLSearchParams(window.location.search);
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motionBehavior = reduceMotion ? 'auto' : 'smooth';

  function isReady(value) {
    if (value === null || value === undefined) return false;
    var v = String(value).trim();
    if (!v) return false;
    if (/^YOUR_/i.test(v)) return false;
    if (/^your[-_]/i.test(v)) return false;
    if (/example\.(com|org)/i.test(v)) return false;
    return true;
  }

  var owner = isReady(cfg.githubOwner) ? String(cfg.githubOwner).trim() : '';
  var repo = isReady(cfg.githubRepo) ? String(cfg.githubRepo).trim() : '';
  var itchUser = isReady(cfg.itchUser) ? String(cfg.itchUser).trim() : '';
  var itchSlug = isReady(cfg.itchSlug) ? String(cfg.itchSlug).trim() : '';
  var releaseTag = isReady(cfg.releaseTag) ? String(cfg.releaseTag).trim() : 'v2.4';
  var email = isReady(cfg.contactEmail) ? String(cfg.contactEmail).trim() : '';

  var githubReady = !!(owner && repo);
  var itchReady = !!(itchUser && itchSlug);
  var emailReady = !!(email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  // This launch is GitHub-only and uses GitHub Issues for feedback.
  // Optional itch / email blocks stay in the markup for later, but are not shown empty.
  document.documentElement.classList.toggle('no-itch', !itchReady);
  document.documentElement.classList.toggle('no-email', !emailReady);

  var localHosts = ['localhost', '127.0.0.1', '::1', '[::1]'];
  var localPreview = window.location.protocol === 'file:' ||
    localHosts.indexOf(window.location.hostname) !== -1 ||
    params.get('preview') === '1' ||
    cfg.localPreview === true;
  var isPrivacyPage = document.documentElement.getAttribute('data-page') === 'privacy';
  var HOME_PREFIX = isPrivacyPage ? 'index.html' : '';

  function homeHash(id) {
    return HOME_PREFIX + '#' + id;
  }

  var repoUrl = githubReady
    ? 'https://github.com/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo)
    : '';
  var releasePageUrl = githubReady
    ? repoUrl + '/releases/tag/' + encodeURIComponent(releaseTag)
    : '';
  var releaseDownloadBase = githubReady
    ? repoUrl + '/releases/download/' + encodeURIComponent(releaseTag)
    : '';
  var issuesUrl = githubReady ? repoUrl + '/issues' : '';
  var itchUrl = itchReady
    ? 'https://' + encodeURIComponent(itchUser) + '.itch.io/' + encodeURIComponent(itchSlug)
    : '';

  var WEB_LOCAL = 'downloads/fengqi-sishi-v2.4-web.html';

  /* Release 附件的文件名必须与“待上传-GitHub-v2.4/”里的 ASCII 文件名完全一致。 */
  var ASSETS = {
    android: {
      file: 'fengqi-sishi-v2.4-android.apk',
      local: 'downloads/fengqi-sishi-v2.4-android.apk',
      inSite: true
    },
    windows: {
      file: 'fengqi-sishi-v2.4-windows-x64.exe',
      local: 'downloads/fengqi-sishi-v2.4-windows-x64.exe',
      inSite: true
    },
    'windows-license': {
      file: 'fengqi-sishi-v2.4-windows-LICENSE.txt',
      local: 'downloads/fengqi-sishi-v2.4-windows-LICENSE.txt',
      inSite: true
    },
    'windows-notice': {
      file: 'fengqi-sishi-v2.4-windows-NOTICE.txt',
      local: 'downloads/fengqi-sishi-v2.4-windows-NOTICE.txt',
      inSite: true
    },
    web: {
      file: 'fengqi-sishi-v2.4-web.html',
      local: 'downloads/fengqi-sishi-v2.4-web.html',
      inSite: true
    },
    readme: {
      file: 'fengqi-sishi-v2.4-readme-zh.txt',
      local: 'downloads/fengqi-sishi-v2.4-readme-zh.txt',
      inSite: true
    },
    notes: {
      file: 'fengqi-sishi-v2.4-release-notes.txt',
      local: 'downloads/fengqi-sishi-v2.4-release-notes.txt',
      inSite: true
    },
    checksums: {
      file: 'fengqi-sishi-v2.4-SHA256SUMS.txt',
      local: 'downloads/fengqi-sishi-v2.4-SHA256SUMS.txt',
      inSite: true
    },
    'mac-apple': {
      file: 'fengqi-sishi-v2.4-macos-apple-silicon.zip',
      local: '../风栖四时-v2.4/macOS/风栖四时-macOS-Apple芯片.zip',
      inSite: false
    },
    'mac-intel': {
      file: 'fengqi-sishi-v2.4-macos-intel.zip',
      local: '../风栖四时-v2.4/macOS/风栖四时-macOS-Intel.zip',
      inSite: false
    },
    'iphone-xcode': {
      file: 'fengqi-sishi-v2.4-iphone-xcode.zip',
      local: '../风栖四时-v2.4/iPhone/风栖四时-Xcode工程.zip',
      inSite: false
    },
    'iphone-pwa': {
      file: 'fengqi-sishi-v2.4-iphone-pwa.zip',
      local: 'downloads/fengqi-sishi-v2.4-iphone-pwa.zip',
      inSite: true
    },
    'iphone-locks': {
      file: 'fengqi-sishi-v2.4-iphone-lockscreens.zip',
      local: 'downloads/fengqi-sishi-v2.4-iphone-lockscreens.zip',
      inSite: true
    }
  };

  function releaseAssetUrl(meta) {
    return releaseDownloadBase + '/' + encodeURIComponent(meta.file);
  }

  /* ---------- 轻提示 ---------- */
  var toastEl = document.getElementById('toast');
  var toastText = toastEl ? toastEl.querySelector('.toast-text') : null;
  var toastTimer = null;

  function showToast(message, ms) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, ms || 5200);
  }

  function scrollToId(id) {
    var target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: motionBehavior, block: 'start' });
    } else if (isPrivacyPage) {
      window.location.href = homeHash(id);
    }
  }

  /* ---------- 账号相关链接 ---------- */
  function applyAccountLinks() {
    var links = document.querySelectorAll('[data-account]');
    Array.prototype.forEach.call(links, function (el) {
      var kind = el.getAttribute('data-account');
      var ready = false;
      var url = '';

      if (kind === 'github-repo') { ready = githubReady; url = repoUrl; }
      else if (kind === 'github-release') { ready = githubReady; url = releasePageUrl; }
      else if (kind === 'github-issues') { ready = githubReady; url = issuesUrl; }
      else if (kind === 'itch') { ready = itchReady; url = itchUrl; }
      else if (kind === 'email') { ready = emailReady; url = 'mailto:' + email; }

      if (ready) {
        el.setAttribute('href', url);
        el.removeAttribute('data-blocked');
        el.removeAttribute('aria-disabled');
        if (kind !== 'email') {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        } else {
          el.removeAttribute('target');
          el.removeAttribute('rel');
        }
      } else {
        el.setAttribute('data-blocked', 'true');
        el.removeAttribute('target');
        el.removeAttribute('rel');
        // 站内占位时给出可滚动的落点，而不是假装跳到不存在的页面。
        if (kind === 'github-repo' || kind === 'github-release') el.setAttribute('href', homeHash('download'));
        else if (kind === 'github-issues') el.setAttribute('href', homeHash('feedback'));
        else if (kind === 'itch') el.setAttribute('href', localPreview ? WEB_LOCAL : homeHash('itch-channel'));
        else if (kind === 'email') el.setAttribute('href', homeHash('feedback'));
      }
    });
  }

  /* ---------- 文件下载链接 ---------- */
  function applyAssetLinks() {
    var links = document.querySelectorAll('[data-asset]');
    Array.prototype.forEach.call(links, function (el) {
      var key = el.getAttribute('data-asset');
      var meta = ASSETS[key];
      if (!meta) return;

      var target = '';
      var mode = '';

      if (githubReady) {
        target = releaseAssetUrl(meta);
        mode = 'github';
      } else if (localPreview) {
        target = meta.local;
        mode = 'local';
      } else if (meta.inSite) {
        target = meta.local;
        mode = 'site';
      }

      if (target) {
        el.setAttribute('href', target);
        el.dataset.linkMode = mode;
        el.removeAttribute('data-blocked');
        el.removeAttribute('title');
      } else {
        el.setAttribute('href', '#download');
        el.dataset.linkMode = 'blocked';
        el.setAttribute('data-blocked', 'true');
        el.setAttribute('title', '发布前请在 site-config.js 填账号');
      }
    });
  }

  /* ---------- 标签文案 ---------- */
  function applyLabels() {
    var repoLabel = githubReady
      ? 'github.com/' + owner + '/' + repo
      : 'github.com/YOUR_GITHUB_USER/fengqi-sishi';
    Array.prototype.forEach.call(document.querySelectorAll('[data-repo-label]'), function (el) {
      el.textContent = repoLabel;
    });

    var itchLabel = itchReady
      ? itchUser + '.itch.io/' + itchSlug
      : 'YOUR_ITCH_USER.itch.io/fengqi-sishi';
    Array.prototype.forEach.call(document.querySelectorAll('[data-itch-label]'), function (el) {
      el.textContent = itchLabel;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-contact-label]'), function (el) {
      el.textContent = emailReady ? email : 'contactEmail 待配置';
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-contact-state]'), function (el) {
      el.textContent = emailReady ? '可直接来信' : '发布前填写';
    });
  }

  /* ---------- 配置提醒条 ---------- */
  function applyConfigBanner() {
    var banner = document.querySelector('[data-config-banner]');
    if (!banner) return;

    var missing = [];
    if (!githubReady) missing.push('GitHub');

    if (!missing.length) {
      banner.hidden = true;
      return;
    }

    banner.hidden = false;
    banner.dataset.mode = localPreview ? 'local' : 'placeholder';

    var titleEl = banner.querySelector('[data-config-title]');
    var copyEl = banner.querySelector('[data-config-copy]');
    var prefix = localPreview ? '本地预览' : '发布前提醒';

    if (titleEl) {
      titleEl.textContent = prefix + ' · ' + missing.join(' / ') + ' 尚未配置';
    }
    if (copyEl) {
      if (localPreview) {
        copyEl.innerHTML = '下载会先走站内 <code>downloads/</code> 或原始发布目录；点 GitHub 按钮时会先给出提示。上线前请把 <code>site-config.js</code> 里的占位值改成真实账号。';
      } else {
        copyEl.innerHTML = '当前仍是占位配置：请把 <code>site-config.js</code> 的 <code>githubOwner</code>、<code>githubRepo</code> 改成真实账号；已放进站内的下载文件仍可直接使用，其余按钮会给出提示。';
      }
    }
  }

  /* ---------- 分享卡片：有真实 siteUrl 时补成绝对地址 ---------- */
  function applySiteMeta() {
    var site = isReady(cfg.siteUrl) ? String(cfg.siteUrl).trim() : '';
    if (!/^https?:\/\//i.test(site)) return;
    if (site.charAt(site.length - 1) !== '/') site += '/';
    var shareUrl = site + (isPrivacyPage ? 'privacy.html' : '');

    function setMeta(selector, attr, value) {
      var node = document.head.querySelector(selector);
      if (node) node.setAttribute(attr, value);
    }

    var canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', shareUrl);

    setMeta('meta[property="og:url"]', 'content', shareUrl);
    setMeta('meta[property="og:image"]', 'content', site + 'og-cover.jpg');
    setMeta('meta[name="twitter:image"]', 'content', site + 'og-cover.jpg');
  }

  /* ---------- 点击兜底：占位时给轻提示，而不是跳到错误页面 ---------- */
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var asset = target.closest('[data-asset][data-blocked="true"]');
    if (asset) {
      event.preventDefault();
      showToast('发布前请在 site-config.js 填账号（githubOwner / githubRepo），这个平台包才会启用下载。');
      return;
    }

    var account = target.closest('[data-account]');
    if (!account) return;
    var kind = account.getAttribute('data-account');

    if (kind === 'github-repo' || kind === 'github-release' || kind === 'github-issues') {
      if (githubReady) return;
      event.preventDefault();
      if (kind !== 'github-issues') scrollToId('download');
      showToast('发布前请在 site-config.js 填 GitHub 账号（githubOwner / githubRepo）；当前先带你看本地下载区。');
      return;
    }

    if (kind === 'itch') {
      if (itchReady) return;
      event.preventDefault();
      if (localPreview) {
        window.open(WEB_LOCAL, '_blank', 'noopener');
        showToast('本地预览：已打开本地网页版。发布前请在 site-config.js 填 itch 账号（itchUser / itchSlug），才能前往 itch.io。');
      } else {
        scrollToId('itch-channel');
        showToast('发布前请在 site-config.js 填 itch 账号（itchUser / itchSlug）；当前先留在下载页。');
      }
      return;
    }

    if (kind === 'email') {
      if (emailReady) return;
      event.preventDefault();
      showToast('发布前请在 site-config.js 填 contactEmail；也欢迎先用 GitHub Issues 或 itch 留言。');
    }
  });

  /* ---------- 移动端菜单 ---------- */
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
      menu.hidden = !open;
      toggle.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(menu.hidden);
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !menu.hidden) setOpen(false);
    });

    setOpen(false);
  }

  /* ---------- 进入视图的轻动画 ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    function revealAll() {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('is-visible'); });
    }

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
    // 保险：长截图、打印或用户快速滚动时，内容不会永远藏着。
    window.setTimeout(revealAll, 3600);
  }

  /* ---------- 初始化 ---------- */
  applyAccountLinks();
  applyAssetLinks();
  applyLabels();
  applyConfigBanner();
  applySiteMeta();
  initMenu();
  initReveal();

  // 暴露少量只读信息，便于发布前检查与自动化验收。
  window.FENGQI_PAGE_STATE = {
    localPreview: localPreview,
    githubReady: githubReady,
    itchReady: itchReady,
    emailReady: emailReady,
    releaseTag: releaseTag,
    repoUrl: repoUrl,
    releasePageUrl: releasePageUrl,
    itchUrl: itchUrl
  };
})();
