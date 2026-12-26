(function () {
  'use strict';

  var I18N = {
    fr: {
      title: 'Veille Médecine Nucléaire', updated: 'Dernière mise à jour',
      tab_news: 'Nouveautés', tab_congress: 'Congrès', tab_sources: 'Sources',
      search: 'Rechercher…', p_all: 'Toute la période', p_7: '7 derniers jours',
      p_30: '30 derniers jours', p_365: '12 derniers mois',
      only_new: 'Nouveau depuis ma dernière visite', show_past: 'Afficher les congrès passés',
      c_dates: 'Dates', c_name: 'Congrès', c_place: 'Lieu', c_spec: 'Domaine', c_abs: 'Deadline abstracts',
      sources_intro: 'Sources surveillées automatiquement.',
      disclaimer: 'Résumés et recommandations générés automatiquement à partir des documents sources. Ils ne remplacent pas la lecture du document original et doivent être validés avant toute application clinique.',
      all: 'Tout', action: 'Ce qu\'il faut faire désormais', isnew: 'Nouveau',
      abstract_only: 'Résumé basé sur l\'abstract seul', title_only: 'Fiche basée sur le titre seul', empty: 'Aucun document pour ces filtres.',
      empty_init: 'Remplissage initial en cours.', cempty: 'Aucun congrès pour ces filtres.',
      all_spec: 'Tous les domaines', unverified: 'date non confirmée', tbd: 'à annoncer',
      open: 'Ouvrir la source',
      rate: 'Ma note', unrated: 'non noté', unrate: 'Effacer',
      stars: function (n) { return n + (n > 1 ? ' étoiles' : ' étoile') + ' sur 5'; },
      cat: {
        guidelines: 'Guidelines', swiss: 'Réglementation suisse', sgnm: 'SGNM',
        theranostics: 'Théranostique', neuro: 'Neurologie', cardio: 'Cardiologie',
        radiopharmacy: 'Radiopharmacie', oncology: 'Oncologie', dosimetry: 'Dosimétrie / physique',
        congress: 'Congrès', general: 'Général'
      }
    },
    en: {
      title: 'Nuclear Medicine Watch', updated: 'Last updated',
      tab_news: 'Updates', tab_congress: 'Congresses', tab_sources: 'Sources',
      search: 'Search…', p_all: 'All time', p_7: 'Last 7 days',
      p_30: 'Last 30 days', p_365: 'Last 12 months',
      only_new: 'New since my last visit', show_past: 'Show past congresses',
      c_dates: 'Dates', c_name: 'Congress', c_place: 'Location', c_spec: 'Field', c_abs: 'Abstract deadline',
      sources_intro: 'Automatically monitored sources.',
      disclaimer: 'Summaries and recommendations are generated automatically from the source documents. They do not replace reading the original document and must be validated before any clinical use.',
      all: 'All', action: 'What to do from now on', isnew: 'New',
      abstract_only: 'Summary based on abstract only', title_only: 'Entry based on title only', empty: 'No document matches these filters.',
      empty_init: 'Initial loading in progress.', cempty: 'No congress matches these filters.',
      all_spec: 'All fields', unverified: 'date not confirmed', tbd: 'TBA',
      open: 'Open source',
      rate: 'My rating', unrated: 'not rated', unrate: 'Clear',
      stars: function (n) { return n + (n === 1 ? ' star' : ' stars') + ' out of 5'; },
      cat: {
        guidelines: 'Guidelines', swiss: 'Swiss regulation', sgnm: 'SGNM',
        theranostics: 'Theranostics', neuro: 'Neurology', cardio: 'Cardiology',
        radiopharmacy: 'Radiopharmacy', oncology: 'Oncology', dosimetry: 'Dosimetry / physics',
        congress: 'Congresses', general: 'General'
      }
    }
  };

  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') || localStorage.getItem('vmn_lang') || 'fr';
  if (!I18N[lang]) lang = 'fr';
  var lastVisit = localStorage.getItem('vmn_last_visit');
  localStorage.setItem('vmn_last_visit', new Date().toISOString());

  var state = { items: [], congresses: [], sources: [], updated: null, cat: 'all' };

  function t(k) { return I18N[lang][k]; }
  function L(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.fr || v.en || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(d) {
    if (!d) return '';
    var dt = new Date(d.length === 10 ? d + 'T00:00:00' : d);
    if (isNaN(dt)) return esc(d);
    return dt.toLocaleDateString(lang === 'fr' ? 'fr-CH' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function el(id) { return document.getElementById(id); }

  // Notes personnelles (0 à 5), propres à ce navigateur. Fiche absente = non notée, distinct de 0.
  var ratings = loadRatings();
  function loadRatings() {
    try {
      var r = JSON.parse(localStorage.getItem('vmn_ratings'));
      return r && typeof r === 'object' && !Array.isArray(r) ? r : {};
    } catch (e) { return {}; }
  }
  function ratingOf(id) {
    var n = Object.prototype.hasOwnProperty.call(ratings, id) ? ratings[id] : null;
    return Number.isInteger(n) && n >= 0 && n <= 5 ? n : null;
  }
  function setRating(id, n) {
    var next = loadRatings(); // relu pour ne pas écraser les notes d'un autre onglet
    if (n === null) delete next[id]; else next[id] = n;
    try { localStorage.setItem('vmn_ratings', JSON.stringify(next)); } catch (e) { return; }
    ratings = next;
  }
  function ratingInner(id) {
    var cur = ratingOf(id), h = '<span class="rlabel">' + esc(t('rate')) + '</span>';
    for (var n = 0; n <= 5; n++) {
      h += '<button type="button" class="' + (n ? 'star' : 'zero') + ((n ? cur >= n : cur === 0) ? ' on' : '') +
        '" data-rate="' + n + '" aria-pressed="' + (cur === n) + '" aria-label="' + esc(t('stars')(n)) +
        '" title="' + esc(t('stars')(n)) + '">' + (n ? '★' : '0') + '</button>';
    }
    return h + '<span class="rval">' + (cur === null ? esc(t('unrated')) : cur + '/5') + '</span>' +
      (cur === null ? '' : '<button type="button" class="unrate" data-rate="clear">' + esc(t('unrate')) + '</button>');
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('.flag').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    el('updated').textContent = state.updated ? fmtDate(state.updated) : '–';
    renderAll();
  }

  function renderCats() {
    var present = {};
    state.items.forEach(function (i) { present[i.category] = true; });
    var cats = ['all'].concat(Object.keys(I18N.fr.cat).filter(function (c) { return present[c]; }));
    el('cats').innerHTML = cats.map(function (c) {
      var label = c === 'all' ? t('all') : t('cat')[c];
      return '<button class="chip' + (state.cat === c ? ' on' : '') + '" data-cat="' + c + '">' + esc(label) + '</button>';
    }).join('');
  }

  function renderNews() {
    var q = el('q').value.trim().toLowerCase();
    var days = +el('period').value;
    var onlyNew = el('onlyNew').checked;
    var now = Date.now();
    var list = state.items.filter(function (i) {
      if (state.cat !== 'all' && i.category !== state.cat) return false;
      if (days && (now - new Date(i.date)) / 864e5 > days) return false;
      if (onlyNew && !(lastVisit && i.added > lastVisit)) return false;
      if (q) {
        var hay = [L(i.title), L(i.summary), L(i.action), i.source].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

    if (!list.length) {
      el('newsList').innerHTML = '<p class="empty">' + esc(state.items.length ? t('empty') : t('empty_init')) + '</p>';
      return;
    }
    el('newsList').innerHTML = list.map(function (i) {
      var isNew = lastVisit && i.added && i.added > lastVisit;
      return '<article class="card">' +
        '<div class="meta">' +
          (isNew ? '<span class="badge new">' + esc(t('isnew')) + '</span>' : '') +
          '<span class="badge">' + esc(t('cat')[i.category] || i.category) + '</span>' +
          '<span>' + esc(i.source || '') + '</span>' +
          '<span>' + fmtDate(i.date) + '</span>' +
          (i.access === 'abstract' ? '<span class="badge abs">' + esc(t('abstract_only')) + '</span>' : '') +
          (i.access === 'title' ? '<span class="badge abs">' + esc(t('title_only')) + '</span>' : '') +
        '</div>' +
        '<h3><a href="' + esc(i.url) + '" target="_blank" rel="noopener">' + esc(L(i.title)) + '</a></h3>' +
        '<p>' + esc(L(i.summary)) + '</p>' +
        (L(i.action) ? '<div class="action"><strong>' + esc(t('action')) + '</strong>' + esc(L(i.action)) + '</div>' : '') +
        '<div class="rating" role="group" aria-label="' + esc(t('rate')) + '" data-id="' + esc(i.id) + '">' + ratingInner(i.id) + '</div>' +
      '</article>';
    }).join('');
  }

  function renderCongress() {
    var specs = {};
    state.congresses.forEach(function (c) { specs[c.specialty] = true; });
    var sel = el('cspec'), cur = sel.value || 'all';
    sel.innerHTML = '<option value="all">' + esc(t('all_spec')) + '</option>' +
      Object.keys(specs).sort().map(function (s) {
        return '<option value="' + esc(s) + '">' + esc(t('cat')[s] || s) + '</option>';
      }).join('');
    sel.value = specs[cur] ? cur : 'all';

    var q = el('cq').value.trim().toLowerCase();
    var showPast = el('cpast').checked;
    var today = new Date().toISOString().slice(0, 10);
    var list = state.congresses.filter(function (c) {
      var past = (c.end || c.start || '9999') < today;
      if (past && !showPast) return false;
      if (sel.value !== 'all' && c.specialty !== sel.value) return false;
      if (q && [c.name, c.city, c.country].join(' ').toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return (a.start || '9999').localeCompare(b.start || '9999'); });

    if (!list.length) {
      el('congList').innerHTML = '<tr><td colspan="5" class="empty">' + esc(t('cempty')) + '</td></tr>';
      return;
    }
    el('congList').innerHTML = list.map(function (c) {
      var past = (c.end || c.start || '9999') < today;
      var dates = c.start ? fmtDate(c.start) + (c.end && c.end !== c.start ? ' – ' + fmtDate(c.end) : '') : esc(t('tbd'));
      var dl = '';
      if (c.abstract_deadline) {
        var dd = (new Date(c.abstract_deadline) - Date.now()) / 864e5;
        dl = '<span' + (dd >= 0 && dd <= 30 ? ' class="soon"' : '') + '>' + fmtDate(c.abstract_deadline) + '</span>';
      }
      return '<tr' + (past ? ' class="past"' : '') + '>' +
        '<td>' + dates + (c.verified === false ? '<br><span class="unv">' + esc(t('unverified')) + '</span>' : '') + '</td>' +
        '<td>' + (c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) + '</a>' : esc(c.name)) + (c.note ? '<br><span class="unv">' + esc(L(c.note)) + '</span>' : '') + '</td>' +
        '<td>' + esc([c.city, c.country].filter(Boolean).join(', ')) + '</td>' +
        '<td>' + esc(t('cat')[c.specialty] || c.specialty || '') + '</td>' +
        '<td>' + dl + '</td></tr>';
    }).join('');
  }

  function renderSources() {
    el('srcList').innerHTML = state.sources.map(function (s) {
      return '<li><span class="badge">' + esc(t('cat')[s.category] || s.category) + '</span> ' +
        '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>';
    }).join('');
  }

  function renderAll() { renderCats(); renderNews(); renderCongress(); renderSources(); }

  document.querySelectorAll('.flag').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      localStorage.setItem('vmn_lang', lang);
      applyLang();
    });
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.toggle('active', x === b); });
      document.querySelectorAll('.panel').forEach(function (p) { p.classList.toggle('active', p.id === b.dataset.tab); });
    });
  });
  el('cats').addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    state.cat = c.dataset.cat;
    renderCats(); renderNews();
  });
  el('newsList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-rate]');
    if (!b) return;
    var box = b.closest('.rating'), v = b.dataset.rate;
    setRating(box.dataset.id, v === 'clear' ? null : +v);
    box.innerHTML = ratingInner(box.dataset.id);
    box.querySelector('[data-rate="' + (v === 'clear' ? 0 : v) + '"]').focus();
  });
  ['q', 'period', 'onlyNew'].forEach(function (id) { el(id).addEventListener('input', renderNews); });
  ['cq', 'cspec', 'cpast'].forEach(function (id) { el(id).addEventListener('input', renderCongress); });

  function get(u) { return fetch(u + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }); }
  Promise.all([get('data/items.json'), get('data/congresses.json'), get('data/sources.json')])
    .then(function (r) {
      state.items = r[0].items || [];
      state.congresses = r[1].congresses || [];
      state.sources = r[2].sources || [];
      state.updated = [r[0].updated, r[1].updated].sort().pop();
      applyLang();
    })
    .catch(function () { applyLang(); });
})();
