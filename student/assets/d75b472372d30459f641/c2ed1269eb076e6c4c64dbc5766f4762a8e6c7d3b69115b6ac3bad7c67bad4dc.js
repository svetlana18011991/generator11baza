(function () {
  const archive = /\/student\/([a-f0-9]{12})\/[^/]*$/.exec(location.pathname);
  window.__EGE_RELEASE = {
    id: archive ? archive[1] : '9755de4a0c92',
    archive: Boolean(archive),
    root: new URL(archive ? '../../' : './', location.href).href
  };
})();