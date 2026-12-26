(function () {
  'use strict';

  var I18N = {
    fr: {
      title: 'Veille Médecine Nucléaire', updated: 'Dernière mise à jour',
      tab_news: 'Nouveautés', tab_ofsp: 'Directives OFSP', tab_congress: 'Congrès',
      o_mn: 'Pertinentes pour la médecine nucléaire', o_page: 'Page OFSP des directives de radioprotection',
      o_date: 'Date', o_title: 'Directive', o_ver: 'Version', o_sheet: 'Fiche', o_see: 'Voir la fiche', o_none: '–',
      o_snap: 'liste relevée le', o_count: 'directives affichées', o_empty: 'Aucune directive pour ces filtres.', tab_sources: 'Sources',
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
      rate: 'Ma note', unrated: 'non noté', unrate: 'Effacer', team: 'Équipe', novotes: 'aucune note',
      votes: function (n) { return n + (n > 1 ? ' notes' : ' note'); },
      n_out: 'Notes et commentaires de l\'équipe : connexion requise.', n_loading: 'Chargement des notes et commentaires…',
      n_in: 'Notes et commentaires de l\'équipe, compte :', n_denied: 'Ce compte n\'est pas autorisé :',
      n_error: 'Notes et commentaires indisponibles pour le moment.', n_save: 'Note non enregistrée. Réessayer.',
      share: 'Partager', by_mail: 'Email', by_wa: 'WhatsApp', in_portal: 'Fiche dans le portail',
      comments: 'Commentaires', c_ph: 'Commentaire visible par l\'équipe. Aucune donnée de patient.',
      c_send: 'Publier', c_del: 'Supprimer', c_fail: 'Commentaire non publié. Réessayer.',
      c_delfail: 'Commentaire non supprimé. Réessayer.', c_sure: 'Confirmer la suppression',
      n_login: 'Se connecter avec Google', n_logout: 'Se déconnecter', n_popup: 'La connexion Google a échoué.',
      stars: function (n) { return n + (n > 1 ? ' étoiles' : ' étoile') + ' sur 5'; },
      cat: {
        guidelines: 'Guidelines', swiss: 'Réglementation suisse', france: 'Sources françaises', sgnm: 'SGNM',
        theranostics: 'Théranostique', neuro: 'Neurologie', cardio: 'Cardiologie',
        radiopharmacy: 'Radiopharmacie', oncology: 'Oncologie', dosimetry: 'Dosimétrie / physique',
        congress: 'Congrès', general: 'Général'
      }
    },
    en: {
      title: 'Nuclear Medicine Watch', updated: 'Last updated',
      tab_news: 'Updates', tab_ofsp: 'FOPH directives', tab_congress: 'Congresses',
      o_mn: 'Relevant to nuclear medicine', o_page: 'FOPH radiation protection directives page',
      o_date: 'Date', o_title: 'Directive', o_ver: 'Version', o_sheet: 'Summary', o_see: 'See summary', o_none: '–',
      o_snap: 'list taken on', o_count: 'directives shown', o_empty: 'No directive matches these filters.', tab_sources: 'Sources',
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
      rate: 'My rating', unrated: 'not rated', unrate: 'Clear', team: 'Team', novotes: 'no ratings',
      votes: function (n) { return n + (n === 1 ? ' rating' : ' ratings'); },
      n_out: 'Team ratings and comments: sign-in required.', n_loading: 'Loading ratings and comments…',
      n_in: 'Team ratings and comments, account:', n_denied: 'This account is not allowed:',
      n_error: 'Ratings and comments are unavailable right now.', n_save: 'Rating not saved. Try again.',
      share: 'Share', by_mail: 'Email', by_wa: 'WhatsApp', in_portal: 'Entry in the portal',
      comments: 'Comments', c_ph: 'Comment visible to the team. No patient data.',
      c_send: 'Post', c_del: 'Delete', c_fail: 'Comment not posted. Try again.',
      c_delfail: 'Comment not deleted. Try again.', c_sure: 'Confirm deletion',
      n_login: 'Sign in with Google', n_logout: 'Sign out', n_popup: 'Google sign-in failed.',
      stars: function (n) { return n + (n === 1 ? ' star' : ' stars') + ' out of 5'; },
      cat: {
        guidelines: 'Guidelines', swiss: 'Swiss regulation', france: 'French sources', sgnm: 'SGNM',
        theranostics: 'Theranostics', neuro: 'Neurology', cardio: 'Cardiology',
        radiopharmacy: 'Radiopharmacy', oncology: 'Oncology', dosimetry: 'Dosimetry / physics',
        congress: 'Congresses', general: 'General'
      }
    }
  };

  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') || localStorage.getItem('vmn_lang') || 'fr';
  if (!I18N[lang]) lang = 'fr';
  var target = params.get('fiche'); // fiche ouverte depuis un lien partagé
  var lastVisit = localStorage.getItem('vmn_last_visit');
  localStorage.setItem('vmn_last_visit', new Date().toISOString());

  var state = { items: [], congresses: [], sources: [], ofsp: null, updated: null, cat: 'all' };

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

  // Notes communes (notes.js). notes = null tant que le stockage partagé n'est pas configuré.
  var notes = null, notesApi = null, notesMsg = '';
  function valid(n) { return Number.isInteger(n) && n >= 0 && n <= 5; }
  function voteOf(uid, id) {
    var v = notes.votes[uid];
    return v && Object.prototype.hasOwnProperty.call(v, id) && valid(v[id]) ? v[id] : null;
  }
  function teamText(id) {
    var all = Object.keys(notes.votes).map(function (u) { return voteOf(u, id); }).filter(function (n) { return n !== null; });
    if (!all.length) return t('novotes');
    var avg = all.reduce(function (x, y) { return x + y; }, 0) / all.length;
    return avg.toLocaleString(lang === 'fr' ? 'fr-CH' : 'en-GB', { maximumFractionDigits: 1 }) + '/5 (' + t('votes')(all.length) + ')';
  }
  function renderNotesBar() {
    var bar = el('notesBar');
    bar.hidden = !notes;
    if (!notes) return;
    var s = notes.status;
    bar.innerHTML = '<span>' + esc(t('n_' + s)) + (s === 'in' || s === 'denied' ? ' ' + esc(notes.email) : '') + '</span>' +
      (s === 'out' ? '<button type="button" data-auth="in">' + esc(t('n_login')) + '</button>' : '') +
      (s === 'in' || s === 'denied' || s === 'error' ? '<button type="button" data-auth="out">' + esc(t('n_logout')) + '</button>' : '') +
      '<span class="nerr" role="alert">' + (notesMsg ? esc(t(notesMsg)) : '') + '</span>';
  }
  function showMsg(k) { notesMsg = k; renderNotesBar(); }
  function ratingInner(id) {
    var cur = voteOf(notes.uid, id), h = '<span class="rlabel">' + esc(t('rate')) + '</span>';
    for (var n = 0; n <= 5; n++) {
      h += '<button type="button" class="' + (n ? 'star' : 'zero') + ((n ? cur >= n : cur === 0) ? ' on' : '') +
        '" data-rate="' + n + '" aria-pressed="' + (cur === n) + '" aria-label="' + esc(t('stars')(n)) +
        '" title="' + esc(t('stars')(n)) + '">' + (n ? '★' : '0') + '</button>';
    }
    return h + '<span class="rval">' + (cur === null ? esc(t('unrated')) : cur + '/5') + '</span>' +
      (cur === null ? '' : '<button type="button" class="unrate" data-rate="clear">' + esc(t('unrate')) + '</button>') +
      '<span class="rteam">' + esc(t('team')) + ' : ' + esc(teamText(id)) + '</span>';
  }

  var openC = {}, drafts = {}; // commentaires dépliés et brouillons, conservés quand la liste est redessinée
  function commentsInner(id) {
    var list = notes.comments.filter(function (c) { return c.fiche === id; })
      .sort(function (a, b) { return a.date - b.date; });
    var h = '<button type="button" class="ctoggle" data-c="toggle" aria-expanded="' + !!openC[id] + '">' +
      esc(t('comments')) + ' (' + list.length + ')</button>';
    if (!openC[id]) return h;
    return h + list.map(function (c) {
      return '<div class="comment"><div class="chead"><strong>' + esc(c.nom) + '</strong> <span>' + fmtDate(c.date.toISOString()) + '</span>' +
        (c.uid === notes.uid ? ' <button type="button" data-c="del" data-cid="' + esc(c.id) + '">' + esc(t('c_del')) + '</button>' : '') +
        '</div><div class="ctext">' + esc(c.texte) + '</div></div>';
    }).join('') +
      '<form class="cform"><textarea rows="2" maxlength="2000" aria-label="' + esc(t('c_ph')) + '" placeholder="' + esc(t('c_ph')) + '">' +
      esc(drafts[id] || '') + '</textarea><button type="submit">' + esc(t('c_send')) + '</button>' +
      '<span class="nerr" role="alert"></span></form>';
  }
  function redrawComments(id, err) {
    document.querySelectorAll('.comments').forEach(function (x) {
      if (x.dataset.id !== id || !notes || notes.status !== 'in') return;
      x.innerHTML = commentsInner(id);
      if (err && x.querySelector('.nerr')) x.querySelector('.nerr').textContent = t(err);
    });
  }
  function shareHtml(i) {
    var link = location.origin + location.pathname + '?lang=' + lang + '&fiche=' + encodeURIComponent(i.id);
    var text = [L(i.title), [i.source, fmtDate(i.date)].filter(Boolean).join(', '), i.url, t('in_portal') + ' : ' + link].filter(Boolean).join('\n\n');
    return '<div class="share"><span>' + esc(t('share')) + '</span>' +
      '<a href="' + esc('mailto:?subject=' + encodeURIComponent(L(i.title)) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'))) + '">' + esc(t('by_mail')) + '</a>' +
      '<a href="' + esc('https://wa.me/?text=' + encodeURIComponent(text)) + '" target="_blank" rel="noopener">' + esc(t('by_wa')) + '</a></div>';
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
      return '<article class="card' + (i.id === target ? ' target' : '') + '" id="item-' + esc(i.id) + '" data-fiche="' + esc(i.id) + '">' +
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
        (notes && notes.status === 'in' ? '<div class="rating" role="group" aria-label="' + esc(t('rate')) + '" data-id="' + esc(i.id) + '">' + ratingInner(i.id) + '</div>' : '') +
        shareHtml(i) +
        (notes && notes.status === 'in' ? '<div class="comments" data-id="' + esc(i.id) + '">' + commentsInner(i.id) + '</div>' : '') +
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

  function renderOfsp() {
    var o = state.ofsp;
    if (!o) { el('ofspList').innerHTML = ''; return; }
    var q = el('oq').value.trim().toLowerCase();
    var onlyMn = el('omn').checked;
    var shown = 0;
    var html = o.sections.map(function (s) {
      var docs = s.docs.filter(function (d) {
        if (onlyMn && !d.mn) return false;
        if (q && [L(d.title), d.title.fr, d.title.en, d.version].join(' ').toLowerCase().indexOf(q) < 0) return false;
        return true;
      }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
      if (!docs.length) return '';
      shown += docs.length;
      return '<h3 class="osec">' + esc(L(s.name)) + '</h3><div class="tablewrap"><table class="ctable otable"><thead><tr>' +
        '<th>' + esc(t('o_date')) + '</th><th>' + esc(t('o_title')) + '</th><th>' + esc(t('o_ver')) + '</th><th>' + esc(t('o_sheet')) + '</th>' +
        '</tr></thead><tbody>' + docs.map(function (d) {
          var recent = d.date && (Date.now() - new Date(d.date)) / 864e5 <= 365;
          return '<tr>' +
            '<td' + (recent ? ' class="orecent"' : '') + '>' + fmtDate(d.date) + '</td>' +
            '<td><a href="' + esc(d.url) + '" target="_blank" rel="noopener">' + esc(L(d.title)) + '</a>' + (d.mn && !onlyMn ? ' <span class="badge">MN</span>' : '') + '</td>' +
            '<td>' + esc(d.version || t('o_none')) + '</td>' +
            '<td>' + (d.item ? '<a href="#item-' + esc(d.item) + '" class="osee" data-item="' + esc(d.item) + '">' + esc(t('o_see')) + '</a>' : esc(t('o_none'))) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }).join('');
    el('ofspList').innerHTML = html || '<p class="empty">' + esc(t('o_empty')) + '</p>';
    el('ometa').textContent = t('o_snap') + ' ' + fmtDate(o.page_snapshot) + ' · ' + shown + ' ' + t('o_count');
    if (o.note) el('ometa').title = L(o.note);
  }

  function showTab(id) {
    document.querySelectorAll('.tab').forEach(function (x) { x.classList.toggle('active', x.dataset.tab === id); });
    document.querySelectorAll('.panel').forEach(function (p) { p.classList.toggle('active', p.id === id); });
  }

  function renderAll() { renderNotesBar(); renderCats(); renderNews(); renderOfsp(); renderCongress(); renderSources(); }

  document.querySelectorAll('.flag').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      localStorage.setItem('vmn_lang', lang);
      applyLang();
    });
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      showTab(b.dataset.tab);
    });
  });
  el('ofspList').addEventListener('click', function (e) {
    var a = e.target.closest('.osee');
    if (!a) return;
    e.preventDefault();
    state.cat = 'all'; el('q').value = ''; el('period').value = '0'; el('onlyNew').checked = false;
    renderCats(); renderNews(); showTab('news');
    var card = el('item-' + a.dataset.item);
    if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.classList.add('flash'); setTimeout(function () { card.classList.remove('flash'); }, 2000); }
  });
  ['oq', 'omn'].forEach(function (id) { el(id).addEventListener('input', renderOfsp); });
  el('cats').addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    state.cat = c.dataset.cat;
    renderCats(); renderNews();
  });
  el('newsList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-rate]');
    if (!b) return;
    var box = b.closest('.rating'), id = box.dataset.id, uid = notes.uid;
    var next = b.dataset.rate === 'clear' ? null : +b.dataset.rate, prev = voteOf(uid, id);
    function put(n) {
      var mine = notes.votes[uid] || (notes.votes[uid] = {});
      if (n === null) delete mine[id]; else mine[id] = n;
      document.querySelectorAll('.rating').forEach(function (x) { if (x.dataset.id === id) x.innerHTML = ratingInner(id); });
    }
    put(next);
    box.querySelector('[data-rate="' + (next || 0) + '"]').focus();
    showMsg('');
    notesApi.save(id, next).catch(function () {
      if (!notes || notes.uid !== uid) return;
      if (voteOf(uid, id) === next) put(prev); // sinon une note plus récente a déjà remplacé celle-ci
      showMsg('n_save');
    });
  });
  el('newsList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    var box = b.closest('.comments'), id = box.dataset.id;
    if (b.dataset.c === 'toggle') {
      openC[id] = !openC[id];
      redrawComments(id);
      box.querySelector('.ctoggle').focus();
      return;
    }
    if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = t('c_sure'); return; }
    b.disabled = true;
    var cid = b.dataset.cid, session = notes;
    notesApi.removeComment(cid).then(function () {
      session.comments = session.comments.filter(function (c) { return c.id !== cid; });
      redrawComments(id);
    }).catch(function () { redrawComments(id, 'c_delfail'); });
  });
  el('newsList').addEventListener('input', function (e) {
    if (e.target.matches('.cform textarea')) drafts[e.target.closest('.comments').dataset.id] = e.target.value;
  });
  el('newsList').addEventListener('submit', function (e) {
    if (!e.target.matches('.cform')) return;
    e.preventDefault();
    var id = e.target.closest('.comments').dataset.id, text = (drafts[id] || '').trim(), session = notes;
    if (!text) return;
    e.target.querySelector('[type=submit]').disabled = true;
    notesApi.addComment(id, text).then(function (c) {
      session.comments.push(c);
      if ((drafts[id] || '').trim() === text) delete drafts[id];
      redrawComments(id);
    }).catch(function () { redrawComments(id, 'c_fail'); });
  });
  el('notesBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-auth]');
    if (!b) return;
    showMsg('');
    if (b.dataset.auth === 'out') { notesApi.signOut(); return; }
    notesApi.signIn().catch(function (err) {
      if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].indexOf(err.code) < 0) showMsg('n_popup');
    });
  });
  ['q', 'period', 'onlyNew'].forEach(function (id) { el(id).addEventListener('input', renderNews); });
  ['cq', 'cspec', 'cpast'].forEach(function (id) { el(id).addEventListener('input', renderCongress); });

  function get(u) { return fetch(u + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }); }
  Promise.all([get('data/items.json'), get('data/congresses.json'), get('data/sources.json'), get('data/ofsp.json').catch(function () { return null; })])
    .then(function (r) {
      state.items = r[0].items || [];
      state.congresses = r[1].congresses || [];
      state.sources = r[2].sources || [];
      state.ofsp = r[3];
      state.updated = [r[0].updated, r[1].updated].sort().pop();
      applyLang();
      var card = target && document.querySelector('[data-fiche="' + CSS.escape(target) + '"]');
      if (card) card.scrollIntoView();
    })
    .catch(function () { applyLang(); });

  import('./notes-config.js').then(function (c) {
    if (!c.default) return;
    return import('./notes.js').then(function (m) {
      notesApi = m.start(c.default, function (s) {
        if (s.status === 'out') { drafts = {}; openC = {}; }
        notes = s; notesMsg = ''; renderNotesBar(); renderNews(); });
    });
  }).catch(function () { notes = { status: 'error', votes: {}, comments: [] }; renderNotesBar(); });
})();
