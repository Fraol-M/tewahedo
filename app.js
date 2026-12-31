(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const C = globalThis.TewahedoCalendar;
  const O = globalThis.TewahedoObservances;
  const A = globalThis.TewahedoArtworks;
  const L = globalThis.TewahedoI18n;
  const SOURCES = {
    prayers: {"title": "Weddase Mariam by weekday · Ge’ez, Amharic and English", "url": "https://teklehaimanotboston.org/wudse-maryam/"},
    wScan: {"title": "Weddase Mariam · Scanned book (PDF)", "url": "https://www.ethiopianorthodox.org/amharic/holybooks/wedasie%20mariam.pdf"},
    daily: {"title": "Daily prayers · Ge’ez, Amharic and English", "url": "https://teklehaimanotboston.org/daily-prayer/"},
    apostles: {"title": "Liturgy of the Apostles · Ge’ez, Amharic and English (PDF)", "url": "https://www.ethiopianorthodox.org/amharic/yezemametsheft/zematarik/KidasehawariatAugust2010.pdf"},
    fullLiturgy: {"title": "The Liturgy of the Ethiopian Church · 14 anaphoras in English (PDF)", "url": "https://www.ethiopianorthodox.org/amharic/yezemametsheft/zematarik/englishethiopianliturgy.pdf"},
    liturgy: {"title": "Browse liturgies by service and language", "url": "https://www.ethiopianorthodox.org/amharic/yezemametsheft/tarik.html"},
    monthIndex: {"title": "Senkessar · Ge’ez and Amharic volumes by month", "url": "https://www.ethiopianorthodox.org/amharic/holybooks/metsehafesenkesar.html"},
    structure: {title:'Literature and liturgical structure', url:'https://www.ethiopianorthodox.org/english/ethiopian/literature.html'},
    saints: {title:'English Synaxarium · parish-hosted PDF', url:'https://stmichaeleotc.org/wp-content/uploads/2022/11/The_Ethiopian_Synaxarium_Full.pdf'},
    calendar: {title:'Religious holidays and calendar', url:'https://www.ethiopianorthodox.org/english/calendar.html'},
    history: {title:'Ethiopian church-history collection', url:'https://www.ethiopianorthodox.org/english/history.html'},
    oriental: {title:'Oriental Orthodox churches · World Council of Churches', url:'https://www.oikoumene.org/church-families/orthodox-churches-oriental'},
    mk: {title:'Mahibere Kidusan · teaching resources', url:'https://eotcmk.org/e/'},
    about: {title:'About EthiopianOrthodox.org', url:'https://www.ethiopianorthodox.org/aboutus.html'},
    ...O.sources
  };
  const books = [
    {id:'weddase', title:'Weddase Mariam', amharic:'ውዳሴ ማርያም', category:'prayer', tag:'Daily prayer', color:'', description:'The praises of Saint Mary, arranged for the days of the week.', cover:'THE PRAISES OF MARY',
      sources: ["prayers", "wScan"]},
    {id:'kidase', title:'The Divine Liturgy', amharic:'ሥርዓተ ቅዳሴ', category:'liturgy', tag:'Worship & liturgy', color:'burgundy', description:'The Liturgy of the Apostles and the collection of fourteen anaphoras.', cover:'THE DIVINE LITURGY',
      sources: ["apostles", "fullLiturgy", "liturgy"]},
    {id:'daily', title:'Daily Prayers', amharic:'ጸሎት ዘዘወትር', category:'prayer', tag:'Daily prayer', color:'ochre', description:'Daily prayers in Ge’ez, Amharic and English.', cover:'DAILY PRAYERS',
      sources: ["daily"]},
    {id:'senkessar', title:'Senkessar', amharic:'ስንክሳር', category:'saints', tag:'Lives of the saints', color:'sage', description:'Discover the saints remembered throughout the Church year.', cover:'LIVES OF THE SAINTS',
      sources: ["saints"]},
  ];

  // The publisher uses different spellings in the individual PDF filenames.
  const monthFiles = [
    "zewerha%20meskerem.pdf",
    "zewerha%20tikemet.pdf",
    "zewerha%20hidar.pdf",
    "zewera%20tahesas.pdf",
    "zewerha%20tir.pdf",
    "zewerha%20yekatit.pdf",
    "zewerha%20megabit.pdf",
    "zwerha%20miazia.pdf",
    "zewerha%20ginbot.pdf",
    "zewerha%20sene.pdf",
    "zewerha%20hamle.pdf",
    "zewera%20nehase.pdf",
    "ze%20pagmen.pdf"
];
  const volumeUrl = index => 'https://www.ethiopianorthodox.org/amharic/holybooks/metsehafe%20senkesar/geeze-amharic/' + monthFiles[index];

  // The reading frame is created only when someone opens a book.
  function editionsFor(book) {
    const choices = book.sources.map(key => ({ key, ...SOURCES[key] }));
    if (book.id === 'senkessar') {
      choices.unshift(...L.months.map((month, i) => ({
        key: 'month-' + i,
        title: month + ' · ' + L.t('Ge’ez and Amharic (PDF)'),
        url: volumeUrl(i)
      })));
    }
    return choices;
  }

  function initialEdition(book) {
    if (book.id === 'senkessar') {
      if (L.language === 'en') return 'saints';
      return 'month-' + (C.supported ? C.parts(C.civilToday()).month - 1 : 0);
    }
    if (book.id === 'kidase' && L.language === 'en') return 'fullLiturgy';
    return book.sources[0];
  }

  function openReader(book) {
    const choices = editionsFor(book);
    dialog.classList.add('reader');
    openDialog('Library', `
      <div class="reader-controls">
        <h2 id="dialog-title">${book.title}</h2>
        <label for="edition" class="sr-only">Reading options</label>
        <select id="edition"></select>
        <button type="button" id="expand-reader" aria-pressed="false">Expand</button>
      </div>
      <div class="reading-area"></div>
      <div class="reader-bottom">
        <span id="reader-status" role="status"></span>
        <a id="reader-source" target="_blank" rel="noopener noreferrer">Original source ↗</a>
      </div>`);
    const select = $('#edition');
    choices.forEach(choice => select.add(new Option(L.t(choice.title), choice.key)));
    select.value = initialEdition(book);
    const area = $('.reading-area');
    const status = $('#reader-status');
    const expand = $('#expand-reader');
    expand.onclick = () => {
      const expanded = dialog.classList.toggle('expanded');
      expand.setAttribute('aria-pressed', String(expanded));
      expand.textContent = L.t(expanded ? 'Restore' : 'Expand');
    };
    function displayEdition() {
      const item = choices[select.selectedIndex];
      const pdf = item.url.endsWith('.pdf');
      const frame = document.createElement('iframe');
      frame.title = select.selectedOptions[0].text;
      frame.referrerPolicy = 'no-referrer';
      // Parish pages need their own scripts for day and language controls.
      // A sandboxed frame cannot run the browser's built-in PDF viewer.
      if (!pdf) frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      const fragment = pdf ? '#view=FitH' : item.key === 'prayers' ? '#list' :
        item.key === 'daily' ? (L.language === 'am' ? '#Amharic' : '#English') : '';
      const source = $('#reader-source');
      source.href = item.url;
      status.textContent = L.t('Loading…');
      frame.addEventListener('load', () => {
        if (!frame.isConnected) return;
        status.textContent = pdf ? L.t('Large PDFs may take time to load.') :
          item.key === 'daily' ? L.t('Tap + beside your language to read.') :
          item.key === 'prayers' ? L.t('Choose a weekday in the prayer text.') : new URL(item.url).hostname;
      });
      frame.src = item.url + fragment;
      area.replaceChildren(frame);
    }
    select.onchange = displayEdition;
    displayEdition();
  }

  const articles = {
    ethiopia: {eyebrow:'Ethiopian church history', title:'A faith carried through generations.', paragraphs:[
      'The story of the Ethiopian Orthodox Tewahedo Church brings together sacred tradition, the history of the Aksumite kingdom, and centuries of worship, scholarship, and monastic life.',
      'A useful place to begin is the fourth-century story of Saint Frumentius and King Ezana. From there, explore the growth of Christian literature in Ge’ez, the Church’s schools, and the monasteries that sustained learning and prayer.',
      'Our history collection will identify traditional accounts as tradition and distinguish them from claims based on historical or archaeological evidence. This is an introductory reading guide; the linked collection offers more detail.'
    ], sources:['history']},
    oriental: {eyebrow:'The Oriental Orthodox family', title:'Ancient churches. A shared faith.', paragraphs:[
      'The Oriental Orthodox family includes the Ethiopian, Eritrean, Coptic, Armenian, Syriac, and Malankara Orthodox churches. Each has its own languages, history, and liturgical heritage.',
      'Their doctrinal heritage is grounded in the first three ecumenical councils: Nicaea, Constantinople, and Ephesus. The history surrounding the Council of Chalcedon in 451 helps explain the distinction between the Oriental Orthodox and Eastern Orthodox church families.',
      'Begin with the World Council of Churches’ overview below. Future articles will introduce each tradition with church sources and careful theological review.'
    ], sources:['oriental']},
    liturgy: {eyebrow:'Understanding worship', title:'An introduction to the Divine Liturgy.', paragraphs:[
      'Ge’ez is the classical liturgical language of the Ethiopian Church. Translations can help readers follow the service, but every translation should be identified by its edition and source.',
      'The liturgy includes the Synaxis, with readings from Scripture, and the Anaphora, the Eucharistic portion. The Ethiopian tradition’s fourteen anaphoras form a rich body of liturgical literature.',
      'Our first step is a readable, reviewed guide to this structure. Full service texts will follow once the edition and publishing permissions are established.'
    ], sources:['structure','liturgy']}
  };
  // Monthly observances use Ethiopian day numbers. Annual feasts remain separate.
  const annual = {
    '1-17': {title:'Meskel · Finding of the True Cross', type:'Annual feast'},
    '5-11': {title:'Timkat · Epiphany', type:'Annual feast'},
    '12-16': {title:'Filseta · Assumption of Saint Mary', type:'Annual feast'}
  };
  function eventsFor(date) {
    const p = C.parts(date);
    return [annual[`${p.month}-${p.day}`], O.forEthiopianDate(p.month,p.day)].filter(Boolean);
  }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function sourceLinks(keys) { return `<div class="source-links">${keys.map(key => `<a href="${SOURCES[key].url}" target="_blank" rel="noopener noreferrer">${SOURCES[key].title}<span aria-hidden="true">↗</span></a>`).join('')}</div>`; }
  function artworkCredits(artwork) {
    return `<p class="artwork-credit">${escapeHTML(artwork.credit)} · <a href="${artwork.license.url}" target="_blank" rel="noopener noreferrer">${artwork.license.name}</a> · <a href="${artwork.sourceUrl}" target="_blank" rel="noopener noreferrer">Artwork source ↗</a></p>`;
  }
  function artworkFigure(artwork,day) {
    return `<figure class="saint-artwork"><span class="artwork-relationship">${escapeHTML(artwork.relationship)}</span><button class="artwork-open" data-artwork-day="${day}" aria-label="Enlarge artwork: ${escapeHTML(artwork.title)}"><span class="icon-mat"><img class="saint-image" src="${artwork.src}" alt="${escapeHTML(artwork.title)}" decoding="async" width="400" height="330"><span class="artwork-zoom" aria-hidden="true">Enlarge ↗</span><span class="artwork-load-error" hidden>Image unavailable. View the artwork source below.</span></span></button><figcaption><strong>${escapeHTML(artwork.title)}</strong><span>${escapeHTML(artwork.origin)}</span>${artworkCredits(artwork)}</figcaption></figure>`;
  }
  // A failed asset must not leave a broken-image symbol or prevent reading.
  function handleArtworkError(event) {
    if (!event.target.matches?.('.saint-image')) return;
    const mat = event.target.closest('.icon-mat');
    if (mat) { mat.classList.add('image-unavailable'); mat.querySelector('.artwork-load-error').hidden = false; }
    else {
      event.target.hidden = true;
      const message = event.target.closest('figure')?.querySelector('.artwork-modal-error');
      if (message) message.hidden = false;
    }
  }
  document.addEventListener('error',handleArtworkError,true);
  $('#day-events').addEventListener('click',event => {
    const button = event.target.closest('[data-artwork-day]');
    if (!button || button.querySelector('.image-unavailable')) return;
    const artwork = A.forEthiopianDate(1,Number(button.dataset.artworkDay));
    if (!artwork) return;
    openDialog('Sacred artwork',`<h2 id="dialog-title">${escapeHTML(artwork.title)}</h2><figure class="artwork-full"><img class="saint-image" src="${artwork.src}" alt="${escapeHTML(artwork.title)}" width="700" height="700"><p class="artwork-modal-error" hidden>Image unavailable. Use the artwork source link below to view it.</p><figcaption>${escapeHTML(artwork.origin)}${artworkCredits(artwork)}</figcaption></figure><p class="artwork-view-note">${escapeHTML(artwork.changes)} Some days show a related feast scene or another saint commemorated on that day; the caption identifies the actual subject.</p>`);
    dialog.classList.add('artwork-dialog');
  });

  // Preferences are optional: the application still works when browser storage is blocked.
  function readSaved() {
    try { const value = JSON.parse(localStorage.getItem('tewahedo:saved') || '[]'); return new Set(Array.isArray(value) ? value.filter(id => books.some(b => b.id === id)) : []); }
    catch { return new Set(); }
  }
  const saved = readSaved();
  let filter = 'all';
  function renderBooks() {
    const query = $('#book-search').value.trim().normalize('NFC').toLocaleLowerCase();
    const visible = books.filter(book => (filter === 'all' || (filter === 'saved' ? saved.has(book.id) : filter === book.category)) && `${book.title} ${book.amharic} ${book.description} ${L.t(book.title)} ${L.t(book.description)} ${L.t(book.tag)} ${book.id === 'daily' ? 'ጸሎተ ዘወትር የዘወትር ጸሎት Tselote Zewetir' : book.id === 'kidase' ? 'Kidase Qidase' : book.id === 'weddase' ? 'Wedase Wudase Maryam' : book.id === 'senkessar' ? 'Synaxarium Sinksar Senksar' : ''}`.normalize('NFC').toLocaleLowerCase().includes(query));
    $('#book-grid').innerHTML = visible.length ? visible.map(book => `<article class="book-card"><div class="book-visual"><button class="save-button" data-save="${book.id}" aria-label="Save ${book.title}" aria-pressed="${saved.has(book.id)}">${saved.has(book.id) ? '▣' : '▢'}</button><button class="book-open" data-book="${book.id}" aria-label="Explore ${book.title}"><span class="book-cover ${book.color}" aria-hidden="true"><span class="cover-cross">✣</span><span class="cover-amharic" lang="am">${book.amharic}</span><span class="cover-english">${book.cover}</span></span></button></div><p class="book-meta">${book.tag}</p><h3>${book.title}</h3><p class="book-description">${book.description}</p><button type="button" class="read-text" data-book="${book.id}">Read here <span aria-hidden="true">›</span></button></article>`).join('') : `<p class="empty-state">${filter === 'saved' && !saved.size ? 'Your saved books will appear here. Use the square bookmark button on a book to save it.' : 'No books match. Try another title or category.'}</p>`;
    $('#saved-count').textContent = saved.size;
    $('#book-results').textContent = `${visible.length} ${visible.length === 1 ? 'book' : 'books'}${query ? ` matching “${$('#book-search').value.trim()}”` : ' in this collection'}`;
    L.localize($('#book-grid'));
    L.localize($('#book-results'));
  }
  $('.filter-list').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    renderBooks();
  });
  $('#book-search').addEventListener('input', renderBooks);
  $('#book-grid').addEventListener('click', event => {
    const saveButton = event.target.closest('[data-save]');
    if (saveButton) {
      const id = saveButton.dataset.save;
      saved.has(id) ? saved.delete(id) : saved.add(id);
      try { localStorage.setItem('tewahedo:saved', JSON.stringify([...saved])); } catch { /* Session-only preference. */ }
      renderBooks();
      const replacement = document.querySelector(`[data-save="${id}"]`);
      (replacement || document.querySelector('[data-filter="saved"]')).focus();
      return;
    }
    const openButton = event.target.closest('[data-book]');
    if (openButton) {
      const book = books.find(item => item.id === openButton.dataset.book);
      openReader(book);
    }
  });

  const dialog = $('#detail-dialog');
  let dialogOpener = null;
  function openDialog(eyebrow, content) {
    dialogOpener = document.activeElement;
    $('#dialog-eyebrow').textContent = eyebrow;
    $('#dialog-content').innerHTML = content;
    L.localize(dialog);
    dialog.showModal();
    dialog.scrollTop = 0;
    $('#close-dialog').focus();
  }
  $('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    dialog.classList.remove('artwork-dialog', 'reader', 'expanded');
    $('#dialog-content').replaceChildren();
    if (dialogOpener?.isConnected) dialogOpener.focus();
  });
  document.querySelectorAll('[data-article]').forEach(button => button.addEventListener('click', () => {
    const article = articles[button.dataset.article];
    openDialog(article.eyebrow, `<h2 id="dialog-title">${article.title}</h2>${article.paragraphs.map(p => `<p>${p}</p>`).join('')}<h3>Continue reading</h3>${sourceLinks(article.sources)}<p class="dialog-status">Introductory community guide · Further theological and historical review is planned.</p>`);
  }));
  $('#sources-button').addEventListener('click', () => openDialog('Sources & editorial care', `<h2 id="dialog-title">Trust begins with a source.</h2><p>Every full text will need an identified edition, language, publishing permission, and reviewer. Online availability alone does not establish permission to republish.</p><p>EthiopianOrthodox.org describes itself as a nonprofit resource drawing on published books. We use it as a reference; we do not imply that this project is endorsed by the Church.</p><p>The calendar includes monthly commemorations for all 30 days of the twelve regular Ethiopian months, based on the parish references below. Selected additional names are included; local lists can vary. Three annual feasts are recorded separately. Pagume and the full liturgical year need their own collection. Civil date conversion uses the browser’s Ethiopic Amete Mihret calendar.</p>${sourceLinks(Object.keys(SOURCES))}`));
  $('#about-button').addEventListener('click', () => openDialog('About the project', '<h2 id="dialog-title">Faith, carried together.</h2><p>Tewahedo is a working name for an independent Ethiopian Orthodox community library. This early preview brings together book introductions, an Ethiopian civil calendar, and sourced introductions to church history.</p><h3>What comes next</h3><p>Reviewed prayer texts in Ge’ez and Amharic, English editions where available, a fuller calendar, and accessible reading controls. Clergy and knowledgeable contributors will help review the collection before publication.</p><p class="dialog-status">This is an independent prototype, not an official Church publication. No registration or payment is required.</p>'));

  const navigation = $('#main-nav');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) navigation.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`)); });
    }, {rootMargin:'-15% 0px -65% 0px'});
    ['home','library','calendar','learn'].forEach(id => observer.observe(document.getElementById(id)));
  }
  $('#year').textContent = new Date().getFullYear();
  renderBooks();
  document.addEventListener('tewahedo:languagechange',renderBooks);

  // Keep civil date conversion usable independently of religious calendar completeness.
  function initializeCalendar() {
    if (!C?.supported) throw new Error('Ethiopian calendar support is unavailable in this browser. Please use a current browser.');
    let today = C.civilToday(), selected = today, displayed = C.startOfMonth(today);
    const gregorian = {format:date => L.gregorian(date,{dateStyle:'full'})};
    const shortDate = {format:date => L.gregorian(date,{month:'short',day:'numeric',year:'numeric'})};
    function showSelected() {
      $('#selected-label').textContent = C.iso(selected) === C.iso(today) ? 'Today in the Church' : 'Selected day';
      $('#selected-date').textContent = `${L.calendarLabel(selected)} ${L.era}`;
      $('#selected-gregorian').textContent = gregorian.format(selected);
      const events = eventsFor(selected);
      const {month,day} = C.parts(selected), artwork = A.forEthiopianDate(month,day);
      $('#day-events').innerHTML = events.length ? events.map(event => `<div class="event-item"><span class="event-type">${event.type}</span><strong class="event-name">${escapeHTML(event.title)}</strong>${event.amharic ? `<p class="event-amharic" lang="am">${event.amharic}</p>` : ''}${event.type === 'Monthly commemoration' && artwork ? artworkFigure(artwork,day) : ''}${event.others?.length ? `<p class="event-summary"><strong>Also remembered:</strong> ${event.others.map(escapeHTML).join('; ')}.</p>` : ''}<div class="event-sources">${(event.sources || ['calendar']).map(key => `<a href="${SOURCES[key].url}" target="_blank" rel="noopener noreferrer">${SOURCES[key].title} ↗</a>`).join('')}</div></div>`).join('') : '<p class="event-summary">Pagume has its own commemorations. They have not been added yet; the regular 30-day monthly cycle is not repeated here.</p>';
      L.localize($('.day-panel'));
    }
    function renderCalendar() {
      const dates = C.daysOfMonth(displayed), first = dates[0], last = dates.at(-1), p = C.parts(first);
      $('#calendar-month').textContent = `${L.months[p.month - 1]} ${p.year}`;
      $('#calendar-range').textContent = `${shortDate.format(first)} – ${shortDate.format(last)}`;
      $('#calendar-days').setAttribute('aria-label', `${L.t('Select a day')} · ${L.months[p.month - 1]} ${p.year}`);
      $('#calendar-days').innerHTML = '<span aria-hidden="true"></span>'.repeat(first.getUTCDay()) + dates.map(date => {
        const day = C.parts(date).day, value = C.iso(date), isSelected = value === C.iso(selected), isToday = value === C.iso(today), events = eventsFor(date);
        const label = `${L.calendarLabel(date)} ${L.era}, ${gregorian.format(date)}${events.length ? `, ${events.map(e => L.t(e.title)).join(', ')}` : ''}`;
        return `<button class="calendar-day${isSelected ? ' selected' : ''}${isToday ? ' is-today' : ''}" data-date="${value}" title="${escapeHTML(label)}" aria-label="${escapeHTML(label)}" aria-pressed="${isSelected}"${isToday ? ' aria-current="date"' : ''}><span class="calendar-numerals"><span>${day}</span><small aria-hidden="true">${date.getUTCDate()}</small></span>${events.length ? `<span class="calendar-observance" aria-hidden="true">${events.map(event => escapeHTML(event.shortTitle || event.title)).join(' · ')}</span>` : ''}</button>`;
      }).join('');
      L.localize($('.calendar-panel'));
      showSelected();
    }
    function updateToday() {
      today = C.civilToday($('#timezone').value);
      selected = today; displayed = C.startOfMonth(today);
      $('#hero-date').textContent = `${L.calendarLabel(today)} ${L.era}`;
      $('#hero-gregorian').textContent = gregorian.format(today);
      $('#convert-date').value = C.iso(today);
      $('#conversion-result').textContent = `${L.calendarLabel(today)} ${L.era}`;
      renderCalendar();
    }
    $('#calendar-days').addEventListener('click', event => {
      const button = event.target.closest('[data-date]');
      if (!button) return;
      selected = C.fromISO(button.dataset.date);
      renderCalendar();
      document.querySelector(`[data-date="${C.iso(selected)}"]`).focus();
      if (window.matchMedia('(max-width: 760px)').matches) {
        $('.day-panel').scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
    });
    $('#monthly-guide-list').innerHTML = Object.values(O.monthly).map(event => `<button class="monthly-guide-day" data-monthly-day="${event.day}"><span class="guide-number">${event.day}</span><span><span lang="am">${event.amharic}</span><strong>${event.shortTitle}</strong></span><span aria-hidden="true">↗</span></button>`).join('');
    L.localize($('#monthly-guide-list'));
    $('#monthly-guide-list').addEventListener('click', event => {
      const button = event.target.closest('[data-monthly-day]');
      if (!button) return;
      // Pagume has no 30-day cycle; use the following Meskerem when browsing the guide.
      if (C.parts(displayed).month === 13) displayed = C.nextMonth(displayed,1);
      selected = C.addDays(displayed, Number(button.dataset.monthlyDay) - 1);
      renderCalendar();
      const selectedButton = document.querySelector(`[data-date="${C.iso(selected)}"]`);
      selectedButton.focus({preventScroll:true});
      selectedButton.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
    $('#previous-month').addEventListener('click', () => { displayed = C.nextMonth(displayed,-1); selected = displayed; renderCalendar(); });
    $('#next-month').addEventListener('click', () => { displayed = C.nextMonth(displayed,1); selected = displayed; renderCalendar(); });
    $('#calendar-today').addEventListener('click', updateToday);
    $('#timezone').addEventListener('change', updateToday);
    $('#convert-date').addEventListener('input', event => {
      const date = C.fromISO(event.target.value);
      $('#conversion-result').textContent = date && event.target.validity.valid ? `${L.calendarLabel(date)} ${L.era}` : 'Choose a valid Gregorian date between 1900 and 2200.';
      L.localize($('#conversion-result'));
    });
    document.addEventListener('tewahedo:languagechange',() => {
      renderCalendar();
      $('#hero-date').textContent = `${L.calendarLabel(today)} ${L.era}`;
      $('#hero-gregorian').textContent = gregorian.format(today);
      const conversionDate = C.fromISO($('#convert-date').value);
      $('#conversion-result').textContent = conversionDate && $('#convert-date').validity.valid ? `${L.calendarLabel(conversionDate)} ${L.era}` : 'Choose a valid Gregorian date between 1900 and 2200.';
      L.localize($('#conversion-result'));
    });
    // Refresh across date boundaries, including a tab returning from sleep.
    function refreshIfNeeded() { if (C.iso(C.civilToday($('#timezone').value)) !== C.iso(today)) updateToday(); }
    window.setInterval(refreshIfNeeded,60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfNeeded(); });
    updateToday();
    // Links from the saints index select a day in a regular Ethiopian month.
    const day = Number(new URLSearchParams(location.search).get('day'));
    if (Number.isInteger(day) && day >= 1 && day <= 30) {
      if (C.parts(displayed).month === 13) displayed = C.nextMonth(displayed, 1);
      selected = C.addDays(displayed, day - 1);
      renderCalendar();
    }
  }
  try { initializeCalendar(); }
  catch (error) {
    $('#hero-date').textContent = 'Calendar unavailable';
    $('#calendar-days').textContent = error.message;
    $('#day-events').textContent = 'Use the calendar reference below while the interactive calendar is unavailable.';
    ['#previous-month','#next-month','#calendar-today','#convert-date','#timezone'].forEach(selector => { $(selector).disabled = true; });
    L.localize(document.documentElement);
  }
})();
