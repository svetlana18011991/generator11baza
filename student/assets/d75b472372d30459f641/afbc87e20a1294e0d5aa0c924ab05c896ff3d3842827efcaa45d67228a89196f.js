(function () {
  const archive = /\/student\/([a-f0-9]{12})\/[^/]*$/.exec(location.pathname);
  window.__EGE_RELEASE = {
    id: archive ? archive[1] : 'd6fda37d1b88',
    archive: Boolean(archive),
    root: new URL(archive ? '../../' : './', location.href).href
  };
})();