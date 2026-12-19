(function () {
  const archive = /\/student\/([a-f0-9]{12})\/[^/]*$/.exec(location.pathname);
  window.__EGE_RELEASE = {
    id: archive ? archive[1] : '9cbbe979fc26',
    archive: Boolean(archive),
    root: new URL(archive ? '../../' : './', location.href).href
  };
})();