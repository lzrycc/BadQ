const https = require('https');
const fs = require('fs');

function get(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 5) {
          let loc = res.headers.location;
          if (loc.startsWith('/')) loc = new URL(url).origin + loc;
          return resolve(get(loc, redirects + 1));
        }
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => resolve({ status: res.statusCode, url, body }));
      })
      .on('error', reject);
  });
}

(async () => {
  const y = require('E:/github/badq/node_modules/js-yaml');
  const checks = [
    ['https://badq.com/he/about/', /[\u05D0-\u05EA]{3,}/, 'HEBREW'],
    ['https://badq.com/sr/evidence/', /Сертификац/, 'SR-CYR'],
    ['https://badq.com/sr/evidence/case-studies/retail-private-label', /Малопродаја/, 'SR-TAG'],
    ['https://badq.com/et/research/', /[\u00F5\u0161\u017E]/, 'ET-DIACR'],
    ['https://badq.com/tl/learn/sup/', /Basahin ang gabay|gabay →/, 'TL-READGUIDE'],
    ['https://badq.com/bg/contact/', /България/, 'BG-COUNTRY'],
    ['https://badq.com/hr/learn/water-safety/', /Sigurnost na vodi/, 'HR-WS-TITLE'],
    ['https://badq.com/hu/about/', /v\u00EDzen \u00E9p\u00EDtett|v\u00EDzre \u00E9p\u00EDtett/i, 'HU-ABOUT'],
    ['https://badq.com/id/research/', /Riset|Penelitian/, 'ID-RESEARCH'],
    ['https://badq.com/lv/evidence/', /Sertific\u0113\u0161ana|sertifik/, 'LV-EVID'],
    ['https://badq.com/ms/learn/sup/', /Baca panduan/, 'MS-READGUIDE'],
    ['https://badq.com/lt/contact/', /Lietuva/, 'LT-COUNTRY'],
    ['https://badq.com/sk/about/', /postaven\u00E9 na vode|vode/i, 'SK-ABOUT'],
    ['https://badq.com/sl/research/', /Raziskave|raziskav/, 'SL-RESEARCH'],
  ];
  let pass = 0,
    fail = 0;
  for (const [url, re, name] of checks) {
    try {
      const r = await get(url);
      const ok = r.status === 200 && re.test(r.body);
      if (ok) pass++;
      else fail++;
      console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' status=' + r.status + ' len=' + r.body.length + ' ' + url);
    } catch (e) {
      fail++;
      console.log('FAIL ' + name + ' ERR ' + e.message + ' ' + url);
    }
  }
  console.log('TOTAL: ' + pass + ' pass, ' + fail + ' fail');
})();
