/* Quote routing and lead tracking, ported from the live WordPress site.
   Forms and tracking IDs come from src/_data/leads.json.
   - A page with `market:` in its front matter sends quote buttons straight to that Jobber form.
   - Other pages open the quote pop-up.
   - Every Jobber link is sent to its market's current form, tagged with where the visitor came from. */
(function () {
  var data = JSON.parse(document.getElementById('tlc-leads').textContent);

  function findMarket(test) {
    for (var i = 0; i < data.markets.length; i++) {
      if (test(data.markets[i])) return data.markets[i];
    }
    return null;
  }

  // Remember for this visit whether the visitor arrived from a Google or Meta ad.
  function cameFrom(flag, test) {
    try {
      var q = new URLSearchParams(location.search);
      var source = (q.get('utm_source') || '').toLowerCase();
      var medium = (q.get('utm_medium') || '').toLowerCase();
      if (test(q, source, medium)) sessionStorage.setItem(flag, '1');
      return sessionStorage.getItem(flag) === '1';
    } catch (e) { return false; }
  }
  function fromGoogleAds() {
    return cameFrom('tlc_from_ads', function (q, source, medium) {
      return q.get('gclid') || q.get('gbraid') || q.get('wbraid') ||
        (source.indexOf('google') > -1 && /cpc|ppc|paid/.test(medium));
    });
  }
  function fromMeta() {
    return cameFrom('tlc_from_meta', function (q, source) {
      return q.get('fbclid') || /facebook|instagram|meta|^fb$|^ig$/.test(source);
    });
  }
  fromGoogleAds();
  fromMeta();

  function formUrl(market) {
    if (fromGoogleAds()) return market.form + '?utm_source=google&source=google_ads';
    if (fromMeta()) return market.form + '?utm_source=facebook&source=social_media';
    return market.form + '?source=website';
  }

  function go(market) {
    var url = formUrl(market);
    var done = false;
    function open() {
      if (!done) { done = true; window.location.href = url; }
    }
    try {
      window.dataLayer.push({ event: 'quote_click', market: market.key });
      window.gtag('event', 'quote_click', { market: market.key });
      window.gtag('event', 'conversion', {
        send_to: data.tracking.adsId + '/' + data.tracking.adsConversionLabel,
        event_callback: open
      });
      // The real "Lead" event is sent by Zapier when Jobber receives a request.
      if (window.fbq) window.fbq('trackCustom', 'QuoteClick', { market: market.key, page: location.pathname });
    } catch (e) {}
    setTimeout(open, 1000); // in case tracking is blocked or slow
  }

  // Limit the pop-up to some markets (commercial page).
  var choices = document.body.getAttribute('data-quote-choices');
  if (choices) {
    choices = choices.split(',');
    document.querySelectorAll('.quote-options [data-market]').forEach(function (link) {
      link.parentNode.hidden = choices.indexOf(link.getAttribute('data-market')) === -1;
    });
  }

  window.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, [data-quote-trigger], [id$="quote-btn"]');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var hub = href.match(/getjobber\.com\/(?:client_)?hubs\/([a-f0-9]{8})/);
    var market = null;

    if (hub) {
      market = findMarket(function (m) { return m.hubId === hub[1]; });
    } else if (el.matches('[data-quote-trigger], [id$="quote-btn"]')) {
      var page = document.body.getAttribute('data-market');
      market = findMarket(function (m) { return m.key === page; });
    }
    if (!market) return; // main.js opens the pop-up

    // Let Ctrl/Cmd/Shift-click open a new tab as usual.
    if (hub && (e.ctrlKey || e.metaKey || e.shiftKey)) { el.href = formUrl(market); return; }
    e.preventDefault();
    e.stopPropagation();
    go(market);
  }, true);
})();
