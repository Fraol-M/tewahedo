/* Local, reversible interface localization. All translated text retains its
 * source text; language changes do not replace controls or their listeners. */
(() => {
  'use strict';
  const dictionary = globalThis.TewahedoAmharic;
  const amMonths = ['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜን'];
  const originals = new WeakMap(), attributes = new WeakMap();
  let language = 'am';
  try { if (localStorage.getItem('tewahedo:language') === 'en') language = 'en'; } catch {}
  Object.assign(dictionary,{
    'Photograph':'ፎቶግራፍ','photograph':'ፎቶግራፍ','Image':'ሥዕል',
    'Unknown artist':'ያልታወቀ ሠዓሊ','Anonymous Ethiopian artist':'ስሙ ያልታወቀ ኢትዮጵያዊ ሠዓሊ',
    'source crop':'በምንጩ የተቆረጠ','reproduction':'የሥዕሉ ቅጂ'
  });
  const changes = 'Displayed without further cropping or color changes.';
  const explanation = 'Some days show a related feast scene or another saint commemorated on that day; the caption identifies the actual subject.';
  dictionary[`${changes} ${explanation}`] = `${dictionary[changes]} ${dictionary[explanation]}`;

  function translatePart(text) {
    if (Object.hasOwn(dictionary,text)) return dictionary[text];
    if (text.endsWith(' ↗')) return `${translatePart(text.slice(0,-2))} ↗`;
    if (text.endsWith(' ·')) return `${translatePart(text.slice(0,-2))} ·`;
    let match = text.match(/^(\d+) books? in this collection$/);
    if (match) return `በዚህ ስብስብ ${match[1]} ${match[1] === '1' ? 'መጽሐፍ' : 'መጻሕፍት'}`;
    match = text.match(/^(\d+) books? matching “(.*)”$/);
    if (match) return `ከ“${match[2]}” ጋር የሚዛመዱ ${match[1]} መጻሕፍት`;
    match = text.match(/^(Save|Explore) (.+)$/);
    if (match) return `${translatePart(match[2])} ${match[1] === 'Save' ? 'አስቀምጥ' : 'ይመልከቱ'}`;
    match = text.match(/^Enlarge artwork: (.+)$/);
    if (match) return `ሥዕሉን አስፋ፦ ${translatePart(match[1])}`;
    if (text.endsWith('.') && Object.hasOwn(dictionary,text.slice(0,-1))) return `${dictionary[text.slice(0,-1)]}።`;
    // These separators join independently catalogued names, credits and labels.
    const pieces = text.split(/( · |; |: | ↗)/);
    if (pieces.length > 1) return pieces.map(piece => /^( · |; |: | ↗)$/.test(piece) ? piece : translatePart(piece)).join('');
    return text;
  }
  function t(value) {
    const text = String(value);
    if (language === 'en' || !text.trim()) return text;
    const leading = text.match(/^\s*/)[0], trailing = text.match(/\s*$/)[0];
    return leading + translatePart(text.trim().replace(/\s+/g,' ')) + trailing;
  }
  function localize(root = document.documentElement) {
    root.querySelectorAll('[data-i18n]').forEach(element => {
      if (!element.firstChild) element.appendChild(document.createTextNode(''));
    });
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest('script,style,noscript,[translate="no"]')) continue;
      const existing = originals.get(node);
      const marked = node.parentElement.getAttribute('data-i18n');
      const source = marked ?? (existing && node.nodeValue === existing.last ? existing.source : node.nodeValue);
      const translated = t(source);
      if (node.nodeValue !== translated) node.nodeValue = translated;
      originals.set(node,{source,last:translated});
    }
    const elements = [root,...root.querySelectorAll('*')];
    for (const element of elements) {
      if (!element.getAttribute || element.closest('[translate="no"]')) continue;
      const records = attributes.get(element) || {};
      for (const name of ['aria-label','placeholder','title','content']) {
        if (!element.hasAttribute(name)) continue;
        const current = element.getAttribute(name), record = records[name];
        const source = record ? (current === record.last ? record.source : current) : (element.getAttribute(`data-i18n-${name}`) ?? current);
        const translated = t(source);
        if (current !== translated) element.setAttribute(name,translated);
        records[name] = {source,last:translated};
      }
      attributes.set(element,records);
    }
  }
  function setLanguage(value) {
    language = value === 'en' ? 'en' : 'am';
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
    try { localStorage.setItem('tewahedo:language',language); } catch {}
    localize();
    document.getElementById('site-language').value = language;
    document.dispatchEvent(new CustomEvent('tewahedo:languagechange'));
  }
  const api = {
    t,localize,setLanguage,
    get language() { return language; },
    get locale() { return language === 'am' ? 'am-ET' : 'en'; },
    get era() { return language === 'am' ? 'ዓ.ም.' : 'E.C.'; },
    get months() { return language === 'am' ? amMonths : globalThis.TewahedoCalendar.months; },
    calendarLabel(date) {
      const p = globalThis.TewahedoCalendar.parts(date);
      return language === 'am' ? `${amMonths[p.month-1]} ${p.day} ቀን ${p.year}` : globalThis.TewahedoCalendar.label(date);
    },
    gregorian(date,options) { return new Intl.DateTimeFormat(api.locale,{...options,calendar:'gregory',numberingSystem:'latn',timeZone:'UTC'}).format(date); }
  };
  globalThis.TewahedoI18n = Object.freeze(api);
  document.documentElement.lang = language;
  document.documentElement.dir = 'ltr';
  localize();
  const select = document.getElementById('site-language');
  select.value = language;
  select.addEventListener('change',event => setLanguage(event.target.value));
})();
