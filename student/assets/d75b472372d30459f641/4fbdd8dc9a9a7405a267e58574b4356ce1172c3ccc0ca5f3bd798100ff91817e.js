(function () {
  const archive = /\/student\/([a-f0-9]{12})\/[^/]*$/.exec(location.pathname);
  window.__EGE_RELEASE = {
    id: archive ? archive[1] : '779f60350e18',
    archive: Boolean(archive),
    root: new URL(archive ? '../../' : './', location.href).href
  };
})();