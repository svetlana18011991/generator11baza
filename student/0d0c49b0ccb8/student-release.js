(function () {
  const archive = /\/student\/([a-f0-9]{12})\/[^/]*$/.exec(location.pathname);
  window.__EGE_RELEASE = {
    id: archive ? archive[1] : '0d0c49b0ccb8',
    archive: Boolean(archive),
    root: new URL(archive ? '../../' : './', location.href).href
  };
})();