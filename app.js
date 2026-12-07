/* The download figure comes straight from the host's own records.
   Every asset on every release is added up, so a new build adds to the total
   instead of starting again at zero. The number is downloads of the file, not
   people, and the page says so under it. */
(function () {
  var REPO = 'selimsyelim-nexus/nexus-20-mobile';
  var API = 'https://api.github.com/repos/' + REPO + '/releases?per_page=100';

  var btn = document.getElementById('dl');
  var num = document.getElementById('count');
  var meta = document.getElementById('dlmeta');

  function mb(bytes) { return (bytes / 1048576).toFixed(1) + ' MB'; }

  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (releases) {
      if (!Array.isArray(releases) || !releases.length) throw new Error('no releases');

      var total = 0;
      var newest = null;

      releases.forEach(function (rel) {
        (rel.assets || []).forEach(function (a) {
          total += a.download_count || 0;
          if (!newest && /\.apk$/i.test(a.name)) newest = a;
        });
      });

      num.textContent = total.toLocaleString('en-US');

      if (newest) {
        btn.href = newest.browser_download_url;
        meta.textContent = 'ANDROID APK \u00b7 ' + mb(newest.size);
      }
    })
    .catch(function () {
      /* If the count cannot be read the button still works: it points at the
         releases page, and the figure stays a dash rather than a guess. */
      num.textContent = '\u2014';
    });
})();
