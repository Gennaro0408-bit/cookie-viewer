const api = globalThis.browser ?? globalThis.chrome;
const $ = (id) => document.getElementById(id);
const t = (key, sub) => api.i18n.getMessage(key, sub);
let cookies = [];

document.documentElement.lang = api.i18n.getUILanguage();
$('copy').textContent = t('copyJson');

async function load() {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url?.startsWith('http')) { $('msg').textContent = t('openSite'); return; }
  $('site').textContent = new URL(tab.url).hostname;
  cookies = await api.cookies.getAll({ url: tab.url });
  $('msg').textContent = t('count', [String(cookies.length)]);
  $('list').replaceChildren(...cookies.map((c) => {
    const li = document.createElement('li');
    const flags = [c.domain, c.path, c.secure && 'Secure', c.httpOnly && 'HttpOnly', c.sameSite,
      c.expirationDate ? t('expires', [new Date(c.expirationDate * 1000).toLocaleString()]) : t('session')].filter(Boolean);
    li.innerHTML = '<div class="row"><span class="name"></span><button class="del"></button></div><div class="val"></div><div class="meta"></div>';
    li.querySelector('.name').textContent = c.name;
    li.querySelector('.del').textContent = t('delete');
    li.querySelector('.val').textContent = c.value;
    li.querySelector('.meta').textContent = flags.join(' · ');
    li.querySelector('.del').onclick = async () => {
      // the cookie's own domain/path, not the tab URL, or subdomain cookies would not match
      const url = `http${c.secure ? 's' : ''}://${c.domain.replace(/^\./, '')}${c.path}`;
      await api.cookies.remove({ url, name: c.name, storeId: c.storeId });
      load();
    };
    return li;
  }));
}

$('copy').onclick = async () => {
  await navigator.clipboard.writeText(JSON.stringify(cookies, null, 2));
  $('msg').textContent = t('copied');
};

load().catch((e) => { $('msg').textContent = t('error', [e.message]); });
