(() => {
  var countrySelect = document.getElementById('country');

  chrome.storage.local.get('fastdata_country', (res) => {
    if (res.fastdata_country) countrySelect.value = res.fastdata_country;
  });

  countrySelect.addEventListener('change', () => {
    chrome.storage.local.set({ fastdata_country: countrySelect.value });
  });

  function injectAndRun(func, args) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]) return;
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        files: ['fill.js']
      }).then(() => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: func,
          args: args || []
        });
      }).catch(() => {});
    });
  }

  // Fill
  document.getElementById('fill').addEventListener('click', () => {
    var country = countrySelect.value || 'argentina';
    injectAndRun(function(c) {
      if (typeof __fakeFillFillForm === 'function') {
        var data = __fakeFillGenData(c);
        var n = __fakeFillFillForm(data);
        __fakeFillShowNotif('Rellenados ' + n + ' campos');
      }
    }, [country]);
    setTimeout(() => window.close(), 120);
  });

  // Toggle floating button
  document.getElementById('toggle-row').addEventListener('click', () => {
    injectAndRun(function() {
      var btn = document.getElementById('fake-filler-btn');
      if (btn) { btn.remove(); return; }
      if (typeof createFakeButton === 'function') createFakeButton();
    });
    setTimeout(() => window.close(), 120);
  });

  // Clear
  document.getElementById('clear-row').addEventListener('click', () => {
    injectAndRun(function() {
      document.querySelectorAll('input, textarea, select').forEach(function(el) {
        if (['hidden','submit','button','file','color','range'].includes(el.type)) return;
        if (el.readOnly || el.disabled) return;
        if (el.tagName === 'SELECT') el.selectedIndex = 0;
        else el.value = '';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
      if (typeof __fakeFillShowNotif === 'function') __fakeFillShowNotif('Campos limpiados');
    });
    setTimeout(() => window.close(), 120);
  });
})();
