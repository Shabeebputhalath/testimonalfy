(function (window, document) {
  'use strict';

  if (window.__testimonalfyEmbedInitialized) {
    window.Testimonalfy?.init();
    return;
  }
  window.__testimonalfyEmbedInitialized = true;

  var PUBLIC_ID_REGEX = /^wdg_[a-f0-9]{24}$/;
  var HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

  var FONT_MAP = {
    'Plus Jakarta Sans': '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    Inter: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    'Georgia Serif': 'Georgia, Cambria, "Times New Roman", serif',
    'Mono Editorial': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  };

  var RADIUS_MAP = {
    'rounded-none': '0px',
    'rounded-lg': '10px',
    'rounded-xl': '14px',
    'rounded-2xl': '18px',
    'rounded-3xl': '24px',
  };

  var SPACING_MAP = {
    compact: { pad: '14px', gap: '10px' },
    balanced: { pad: '18px', gap: '14px' },
    spacious: { pad: '24px', gap: '18px' },
  };

  var DEFAULT_CONFIG = {
    theme: 'light',
    bgColor: '#ffffff',
    textColor: '#111827',
    accentColor: '#dc2626',
    fontFamily: 'Plus Jakarta Sans',
    borderRadius: 'rounded-2xl',
    spacing: 'balanced',
    visibleCount: 3,
    showRating: true,
    showName: true,
    showCompany: true,
  };

  var inflightFetches = Object.create(null);

  function detectDefaultApiOrigin() {
    if (document.currentScript && document.currentScript.src) {
      try {
        return new URL(document.currentScript.src, window.location.href).origin;
      } catch (_) {}
    }

    var scripts = document.querySelectorAll('script[src]');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute('src') || '';
      if (/\/embed\.js(?:\?|$)/i.test(src)) {
        try {
          return new URL(src, window.location.href).origin;
        } catch (_) {}
      }
    }

    return window.location.origin;
  }

  var DEFAULT_API_ORIGIN = detectDefaultApiOrigin();

  function sanitizeColor(value, fallback) {
    return typeof value === 'string' && HEX_COLOR_REGEX.test(value.trim())
      ? value.trim()
      : fallback;
  }

  function isSafeHttpUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return false;
    try {
      var parsed = new URL(url.trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  function getInitials(name) {
    var parts = String(name || 'Customer')
      .trim()
      .split(/\s+/)
      .slice(0, 2);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].charAt(0)) {
        out += parts[i].charAt(0).toUpperCase();
      }
    }
    return out || 'C';
  }

  function createEl(tag, className, styles) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (styles) {
      var keys = Object.keys(styles);
      for (var i = 0; i < keys.length; i++) {
        node.style[keys[i]] = styles[keys[i]];
      }
    }
    return node;
  }

  function createTextEl(tag, text, className, styles) {
    var node = createEl(tag, className, styles);
    node.textContent = text;
    return node;
  }

  function normalizeConfig(rawCfg, designId, widgetType) {
    var cfg = Object.assign({}, DEFAULT_CONFIG, rawCfg || {});
    var isDark = cfg.theme === 'dark' || widgetType === 'Dark' || designId === 'dark-contrast-cards';

    var rawBg = sanitizeColor(cfg.bgColor, isDark ? '#7f1d1d' : '#ffffff');
    var rawText = sanitizeColor(cfg.textColor, isDark ? '#ffffff' : '#111827');
    var cardBg = isDark && (rawBg === '#ffffff' || rawBg === '#fff7f7') ? '#7f1d1d' : rawBg;
    var cardText = isDark && rawText === '#111827' ? '#ffffff' : rawText;

    return {
      isDark: isDark,
      cardBg: cardBg,
      cardText: cardText,
      mutedText: isDark ? 'rgba(254, 226, 226, 0.8)' : '#6b7280',
      borderColor: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(220, 38, 38, 0.14)',
      accentColor: sanitizeColor(cfg.accentColor, '#dc2626'),
      fontFamily: FONT_MAP[cfg.fontFamily] || FONT_MAP['Plus Jakarta Sans'],
      radius: RADIUS_MAP[cfg.borderRadius] || RADIUS_MAP['rounded-2xl'],
      spacing: SPACING_MAP[cfg.spacing] || SPACING_MAP.balanced,
      visibleCount: Math.min(Math.max(Number(cfg.visibleCount) || 3, 1), 6),
      showRating: cfg.showRating !== false,
      showName: cfg.showName !== false,
      showCompany: cfg.showCompany !== false,
    };
  }

  function buildStylesheet(tokens) {
    var style = document.createElement('style');
    style.textContent = [
      ':host { display: block; width: 100%; box-sizing: border-box; font-family: ' + tokens.fontFamily + '; color: ' + tokens.cardText + '; }',
      '*, *::before, *::after { box-sizing: border-box; }',
      '.tf-root { width: 100%; font-family: ' + tokens.fontFamily + '; }',
      '.tf-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: ' + tokens.spacing.gap + '; align-items: stretch; }',
      '.tf-masonry { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: ' + tokens.spacing.gap + '; align-items: start; }',
      '.tf-stack { display: grid; grid-template-columns: 1fr; gap: ' + tokens.spacing.gap + '; }',
      '.tf-card { background: ' + tokens.cardBg + '; color: ' + tokens.cardText + '; border: 1px solid ' + tokens.borderColor + '; border-radius: ' + tokens.radius + '; padding: ' + tokens.spacing.pad + '; box-shadow: 0 6px 20px -12px rgba(17, 24, 39, 0.14); display: flex; flex-direction: column; justify-content: space-between; gap: 12px; transition: transform 180ms ease; }',
      '.tf-card:hover { transform: translateY(-2px); }',
      '.tf-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }',
      '.tf-stars { display: inline-flex; align-items: center; gap: 2px; color: #f59e0b; font-size: 14px; line-height: 1; }',
      '.tf-pill { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; background: ' + (tokens.isDark ? 'rgba(255,255,255,0.16)' : '#fef2f2') + '; color: ' + (tokens.isDark ? '#fecaca' : tokens.accentColor) + '; }',
      '.tf-quote { margin: 0; font-size: 13.5px; line-height: 1.6; color: ' + tokens.cardText + '; word-break: break-word; }',
      '.tf-author { display: flex; align-items: center; gap: 10px; padding-top: 10px; border-top: 1px solid ' + tokens.borderColor + '; }',
      '.tf-avatar { width: 32px; height: 32px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; overflow: hidden; }',
      '.tf-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }',
      '.tf-name { font-size: 12.5px; font-weight: 600; color: ' + tokens.cardText + '; line-height: 1.25; }',
      '.tf-role { font-size: 11px; color: ' + tokens.mutedText + '; margin-top: 2px; line-height: 1.25; }',
      '.tf-strip { background: ' + tokens.cardBg + '; color: ' + tokens.cardText + '; border: 1px solid ' + tokens.borderColor + '; border-radius: ' + tokens.radius + '; padding: ' + tokens.spacing.pad + '; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; box-shadow: 0 6px 20px -12px rgba(17, 24, 39, 0.14); }',
      '.tf-strip-body { flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 6px; }',
      '.tf-avatar-stack { display: flex; align-items: center; }',
      '.tf-avatar-stack .tf-avatar { margin-left: -8px; border: 2px solid #ffffff; }',
      '.tf-avatar-stack .tf-avatar:first-child { margin-left: 0; }',
      '.tf-spotlight { text-align: center; align-items: center; }',
      '.tf-spotlight .tf-quote { font-size: 15.5px; font-weight: 500; max-width: 560px; margin: 0 auto; }',
      '.tf-spotlight-icon { width: 34px; height: 34px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; background: ' + (tokens.isDark ? 'rgba(255,255,255,0.16)' : '#fef2f2') + '; color: ' + (tokens.isDark ? '#ffffff' : tokens.accentColor) + '; }',
      '.tf-carousel-controls { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; gap: 8px; }',
      '.tf-dots { display: flex; align-items: center; gap: 6px; }',
      '.tf-dot { height: 7px; border-radius: 999px; border: 0; padding: 0; cursor: pointer; transition: all 180ms ease; }',
      '.tf-nav-btns { display: flex; align-items: center; gap: 6px; }',
      '.tf-nav-btn { width: 28px; height: 28px; border-radius: 999px; border: 1px solid rgba(220,38,38,0.22); background: #ffffff; color: #111827; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }',
      '.tf-nav-btn:hover { border-color: ' + tokens.accentColor + '; color: ' + tokens.accentColor + '; }',
      '.tf-state { border-radius: 16px; border: 1px dashed rgba(220, 38, 38, 0.25); background: #fffafa; color: #6b7280; padding: 18px 16px; text-align: center; font-size: 13px; }',
      '.tf-loading { color: #991b1b; }',
    ].join('\n');
    return style;
  }

  function renderStarRow(rating) {
    var count = Math.min(Math.max(Number(rating) || 5, 1), 5);
    var row = createEl('span', 'tf-stars');
    row.setAttribute('aria-label', count + ' out of 5 stars');
    row.textContent = '\u2605'.repeat(count) + '\u2606'.repeat(5 - count);
    return row;
  }

  function renderAvatar(item, tokens, index) {
    var avatar = createEl('span', 'tf-avatar', {
      backgroundColor: tokens.isDark ? '#ffffff' : index % 2 === 0 ? tokens.accentColor : '#fee2e2',
      color: tokens.isDark ? '#991b1b' : index % 2 === 0 ? '#ffffff' : '#991b1b',
    });

    if (isSafeHttpUrl(item.avatarUrl)) {
      var img = document.createElement('img');
      img.src = item.avatarUrl.trim();
      img.alt = item.customerName || 'Customer avatar';
      img.loading = 'lazy';
      img.onerror = function () {
        avatar.textContent = getInitials(item.customerName);
      };
      avatar.appendChild(img);
    } else {
      avatar.textContent = getInitials(item.customerName);
    }

    return avatar;
  }

  function renderAttribution(item, tokens, index) {
    if (!tokens.showName && !tokens.showCompany) return null;

    var wrap = createEl('div', 'tf-author');
    wrap.appendChild(renderAvatar(item, tokens, index));

    var info = createEl('div');
    if (tokens.showName && item.customerName) {
      info.appendChild(createTextEl('div', item.customerName, 'tf-name'));
    }

    if (tokens.showCompany) {
      var metaParts = [];
      if (item.customerRole) metaParts.push(item.customerRole);
      if (item.company) metaParts.push(item.company);
      if (metaParts.length > 0) {
        info.appendChild(createTextEl('div', metaParts.join(', '), 'tf-role'));
      }
    }

    wrap.appendChild(info);
    return wrap;
  }

  function buildCard(item, tokens, index, options) {
    var opts = options || {};
    var card = createEl('article', 'tf-card');

    if (opts.borderLeft) {
      card.style.borderLeftWidth = '4px';
      card.style.borderLeftColor = tokens.accentColor;
    }
    if (opts.borderTop) {
      card.style.borderTopWidth = '3px';
      card.style.borderTopColor = tokens.accentColor;
    }

    if (tokens.showRating || opts.badgeText) {
      var top = createEl('div', 'tf-card-top');
      top.appendChild(tokens.showRating ? renderStarRow(item.rating) : createEl('span'));
      if (opts.badgeText) {
        top.appendChild(createTextEl('span', opts.badgeText, 'tf-pill'));
      }
      card.appendChild(top);
    }

    var quote = createEl(opts.italic ? 'blockquote' : 'p', 'tf-quote');
    if (opts.italic) quote.style.fontStyle = 'italic';
    quote.textContent = '\u201C' + String(item.content || '') + '\u201D';
    card.appendChild(quote);

    var attr = renderAttribution(item, tokens, index);
    if (attr) card.appendChild(attr);

    return card;
  }

  function renderStripLayout(items, tokens) {
    var lead = items[0];
    var strip = createEl('div', 'tf-strip');
    var body = createEl('div', 'tf-strip-body');

    var topRow = createEl('div', 'tf-card-top');
    if (tokens.showRating) topRow.appendChild(renderStarRow(lead.rating));
    topRow.appendChild(createTextEl('span', 'Verified Customer', 'tf-pill'));
    body.appendChild(topRow);

    body.appendChild(
      createTextEl('p', '\u201C' + String(lead.content || '') + '\u201D', 'tf-quote')
    );

    if (tokens.showName || tokens.showCompany) {
      var parts = [];
      if (tokens.showName && lead.customerName) parts.push(lead.customerName);
      if (tokens.showCompany && (lead.customerRole || lead.company)) {
        parts.push([lead.customerRole, lead.company].filter(Boolean).join(', '));
      }
      if (parts.length > 0) {
        body.appendChild(createTextEl('div', parts.join(' \u00B7 '), 'tf-role'));
      }
    }

    strip.appendChild(body);

    var stack = createEl('div', 'tf-avatar-stack');
    var maxAvatars = Math.min(items.length, 3);
    for (var i = 0; i < maxAvatars; i++) {
      stack.appendChild(renderAvatar(items[i], tokens, i));
    }
    strip.appendChild(stack);

    return strip;
  }

  function renderSpotlightLayout(items, tokens) {
    var hero = items[0];
    var card = createEl('article', 'tf-card tf-spotlight');

    var quoteBadge = createTextEl('span', '\u201D', 'tf-spotlight-icon');
    card.appendChild(quoteBadge);

    if (tokens.showRating) {
      var starsWrap = createEl('div', '', { display: 'flex', justifyContent: 'center' });
      starsWrap.appendChild(renderStarRow(hero.rating));
      card.appendChild(starsWrap);
    }

    card.appendChild(
      createTextEl('p', '\u201C' + String(hero.content || '') + '\u201D', 'tf-quote')
    );

    if (tokens.showName || tokens.showCompany) {
      var footer = createEl('div');
      if (tokens.showName && hero.customerName) {
        footer.appendChild(createTextEl('div', hero.customerName, 'tf-name'));
      }
      if (tokens.showCompany) {
        var meta = [hero.customerRole, hero.company].filter(Boolean).join(', ');
        if (meta) footer.appendChild(createTextEl('div', meta, 'tf-role'));
      }
      card.appendChild(footer);
    }

    return card;
  }

  function renderCarouselLayout(items, tokens, designId) {
    var wrapper = createEl('div');
    var slideIndex = 0;
    var track = createEl('div', designId === 'horizontal-slider' && items.length > 1 ? 'tf-grid' : 'tf-stack');
    var controls = createEl('div', 'tf-carousel-controls');

    function redraw() {
      track.textContent = '';
      controls.textContent = '';

      var safeIdx = slideIndex % items.length;
      var toShow =
        designId === 'horizontal-slider' && items.length > 1
          ? [items[safeIdx], items[(safeIdx + 1) % items.length]]
          : [items[safeIdx]];

      for (var i = 0; i < toShow.length; i++) {
        track.appendChild(buildCard(toShow[i], tokens, i, { badgeText: 'Featured' }));
      }

      var dots = createEl('div', 'tf-dots');
      for (var d = 0; d < items.length; d++) {
        (function (idx) {
          var dot = createEl('button', 'tf-dot', {
            width: idx === safeIdx ? '18px' : '7px',
            backgroundColor: idx === safeIdx ? tokens.accentColor : '#fecaca',
          });
          dot.type = 'button';
          dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
          dot.onclick = function () {
            slideIndex = idx;
            redraw();
          };
          dots.appendChild(dot);
        })(d);
      }
      controls.appendChild(dots);

      if (items.length > 1) {
        var nav = createEl('div', 'tf-nav-btns');
        var prevBtn = createTextEl('button', '\u2039', 'tf-nav-btn');
        prevBtn.type = 'button';
        prevBtn.setAttribute('aria-label', 'Previous testimonial');
        prevBtn.onclick = function () {
          slideIndex = (slideIndex - 1 + items.length) % items.length;
          redraw();
        };

        var nextBtn = createTextEl('button', '\u203A', 'tf-nav-btn');
        nextBtn.type = 'button';
        nextBtn.setAttribute('aria-label', 'Next testimonial');
        nextBtn.onclick = function () {
          slideIndex = (slideIndex + 1) % items.length;
          redraw();
        };

        nav.appendChild(prevBtn);
        nav.appendChild(nextBtn);
        controls.appendChild(nav);
      }
    }

    redraw();
    wrapper.appendChild(track);
    wrapper.appendChild(controls);
    return wrapper;
  }

  function renderWidgetContent(shadow, payload) {
    shadow.textContent = '';

    var widget = payload && payload.widget ? payload.widget : {};
    var testimonials = Array.isArray(payload && payload.testimonials)
      ? payload.testimonials
      : [];

    var tokens = normalizeConfig(widget.config, widget.designId, widget.widgetType);
    shadow.appendChild(buildStylesheet(tokens));

    var root = createEl('div', 'tf-root');
    var visible = testimonials.slice(0, tokens.visibleCount);

    if (visible.length === 0) {
      root.appendChild(createTextEl('div', 'No published testimonials yet.', 'tf-state'));
      shadow.appendChild(root);
      return;
    }

    var type = widget.widgetType;
    var designId = widget.designId;

    if (type === 'Strip' || designId === 'compact-trust-strip') {
      root.appendChild(renderStripLayout(visible, tokens));
    } else if (type === 'Spotlight' || designId === 'single-featured-testimonial') {
      root.appendChild(renderSpotlightLayout(visible, tokens));
    } else if (type === 'Carousel' || designId === 'spotlight-carousel' || designId === 'horizontal-slider') {
      root.appendChild(renderCarouselLayout(visible, tokens, designId));
    } else if (type === 'Editorial' || designId === 'elegant-quote-layout') {
      var edStack = createEl('div', 'tf-stack');
      for (var e = 0; e < visible.length; e++) {
        edStack.appendChild(
          buildCard(visible[e], tokens, e, { borderLeft: true, italic: true, badgeText: 'Verified Story' })
        );
      }
      root.appendChild(edStack);
    } else if (type === 'Wall' || designId === 'masonry-wall') {
      var wallGrid = createEl('div', 'tf-masonry');
      for (var w = 0; w < visible.length; w++) {
        wallGrid.appendChild(buildCard(visible[w], tokens, w, { borderTop: true }));
      }
      root.appendChild(wallGrid);
    } else if (type === 'Grid' || designId === 'modern-saas-grid' || designId === 'customer-review-grid') {
      var gridWrap = createEl('div', 'tf-grid');
      for (var g = 0; g < visible.length; g++) {
        var badge = designId === 'customer-review-grid'
          ? String(visible[g].rating || 5) + '.0 \u2605 Verified'
          : 'SaaS Verified';
        gridWrap.appendChild(buildCard(visible[g], tokens, g, { badgeText: badge }));
      }
      root.appendChild(gridWrap);
    } else {
      // Minimal & Dark Contrast multi-card layout
      var defaultGrid = createEl('div', visible.length > 1 ? 'tf-grid' : 'tf-stack');
      for (var m = 0; m < visible.length; m++) {
        defaultGrid.appendChild(buildCard(visible[m], tokens, m, { badgeText: 'Verified' }));
      }
      root.appendChild(defaultGrid);
    }

    shadow.appendChild(root);
  }

  function renderState(shadow, message, isLoading) {
    shadow.textContent = '';
    var tokens = normalizeConfig({}, '', '');
    shadow.appendChild(buildStylesheet(tokens));
    var stateEl = createTextEl(
      'div',
      message,
      'tf-state' + (isLoading ? ' tf-loading' : '')
    );
    shadow.appendChild(stateEl);
  }

  function fetchPublicWidget(apiOrigin, publicId) {
    var cacheKey = apiOrigin + '::' + publicId;
    if (inflightFetches[cacheKey]) {
      return inflightFetches[cacheKey];
    }

    var url = apiOrigin + '/api/public/widgets/' + encodeURIComponent(publicId);
    var promise = fetch(url, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      headers: { Accept: 'application/json' },
    })
      .then(function (response) {
        if (response.ok) {
          return response.json().then(function (data) {
            return { ok: true, status: response.status, data: data };
          });
        }
        return { ok: false, status: response.status };
      })
      .catch(function () {
        return { ok: false, status: 0 };
      })
      .finally(function () {
        delete inflightFetches[cacheKey];
      });

    inflightFetches[cacheKey] = promise;
    return promise;
  }

  function mountContainer(container) {
    if (!container || container.dataset.testimonalfyState) {
      return;
    }

    var rawPublicId = (container.getAttribute('data-public-id') || '').trim();
    var shadow = container.shadowRoot || container.attachShadow({ mode: 'open' });

    if (!PUBLIC_ID_REGEX.test(rawPublicId)) {
      container.dataset.testimonalfyState = 'error';
      renderState(shadow, 'This testimonial widget is unavailable.', false);
      return;
    }

    container.dataset.testimonalfyState = 'loading';
    renderState(shadow, 'Loading testimonials...', true);

    var apiBaseAttr = (container.getAttribute('data-api-base') || '').trim();
    var apiOrigin = DEFAULT_API_ORIGIN;
    if (apiBaseAttr && isSafeHttpUrl(apiBaseAttr)) {
      apiOrigin = new URL(apiBaseAttr).origin;
    }

    fetchPublicWidget(apiOrigin, rawPublicId).then(function (result) {
      if (result.ok && result.data && result.data.success) {
        container.dataset.testimonalfyState = 'loaded';
        renderWidgetContent(shadow, result.data);
        return;
      }

      container.dataset.testimonalfyState = 'error';
      if (result.status === 429) {
        renderState(
          shadow,
          'Testimonials are temporarily busy. Please refresh shortly.',
          false
        );
      } else if (result.status === 400 || result.status === 404) {
        renderState(shadow, 'This testimonial widget is unavailable.', false);
      } else {
        renderState(shadow, 'Unable to load testimonials right now.', false);
      }
    });
  }

  function scanWidgets() {
    var nodes = document.querySelectorAll(
      '.testimonalfy-widget, [data-testimonalfy-widget]'
    );
    for (var i = 0; i < nodes.length; i++) {
      mountContainer(nodes[i]);
    }
  }

  window.Testimonalfy = { init: scanWidgets };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scanWidgets);
  } else {
    scanWidgets();
  }

  if (typeof window.MutationObserver === 'function' && document.documentElement) {
    var scheduled = false;
    var observer = new window.MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      window.setTimeout(function () {
        scheduled = false;
        scanWidgets();
      }, 60);
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
})(window, document);
