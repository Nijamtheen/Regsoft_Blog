(() => {
  const slugs = {
 'home':'','services':'services',
 'svc-software':'services/custom-software-development','svc-cloud':'services/cloud-it-infrastructure','svc-managed':'services/managed-it-services',
 'svc-consulting':'services/it-consulting','svc-web':'services/web-application-development','svc-marketing':'services/digital-marketing-branding',
 'products':'products','products/ni-mindset':'products/ni-mindset','products/campus-d2':'products/campus-d2','products/school-d2':'products/school-d2','products/corporate-d2':'products/corporate-d2',
 'about':'about-us','leadership':'about-us/leadership','values':'about-us/our-values','locations':'about-us/locations','trust':'about-us/trust-and-security','investors':'about-us/investors',
 'careers':'careers','insights':'insights','ins-ai-gap':'insights/closing-the-ai-value-gap','ins-market':'insights/technology-market-mid-sized-organisations','ins-aiops':'insights/managed-it-services-aiops','ins-case':'insights/case-study','ins-event':'insights/events',
 'news':'newsroom','news-brand':'newsroom/regsoft-corporate-brand-launch','news-d2':'newsroom/regent-campus-d2-platform-launch','news-services':'newsroom/managed-it-cloud-expansion','media':'newsroom/media',
 'contact':'contact-us','legal-privacy':'privacy-policy','legal-terms':'terms-of-use','legal-cookies':'cookie-policy','legal-access':'accessibility-statement'
};
  const local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function href(route) {
    if (route === 'insights') return local ? 'insights.html' : '/insights.html';
    if (route === 'ai-workflow-automation') return local ? 'ai-workflow-automation.html' : '/ai-workflow-automation.html';
    if (local) return route === 'home' ? 'index.html' : 'index.html?page=' + encodeURIComponent(route);
    const slug = Object.prototype.hasOwnProperty.call(slugs, route) ? slugs[route] : route;
    return '/' + slug;
  }
  function updateLink(anchor) {
    const raw = anchor.getAttribute('href');
    if (!raw || raw.startsWith('#')) return;
    let url;
    try { url = new URL(raw, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    const file = url.pathname.split('/').pop();
    if (file === 'insights.html' || file === 'ai-workflow-automation.html') {
      const route = file.replace(/\.html$/, '');
      const destination = href(route) + url.hash;
      if (raw !== destination) anchor.setAttribute('href', destination);
      return;
    }
    if (!/(?:^|\/)index\.html$/.test(url.pathname)) return;
    const route = url.searchParams.get('page') || 'home';
    const destination = href(route) + url.hash;
    if (raw !== destination) anchor.setAttribute('href', destination);
  }
  function update(root) {
    if (root.matches?.('a[href]')) updateLink(root);
    root.querySelectorAll?.('a[href]').forEach(updateLink);
  }
  window.RegsoftNavigation = {href};
  function initialize() {
    update(document);
    new MutationObserver(changes => changes.forEach(change => {
      if (change.type === 'attributes') updateLink(change.target);
      else change.addedNodes.forEach(node => { if (node.nodeType === 1) update(node); });
    })).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['href']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, {once: true});
  else initialize();
})();
