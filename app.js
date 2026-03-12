const STORAGE_KEY = 'one-love-mobile-v1';

const state = {
  lang: 'de',
  currentScreen: 'home',
  donateTab: 'donor',
  helperTab: 'cases',
  currentUser: null,
  db: loadDB(),
};

const i18n = {
  de: {
    brandSub: 'Spenden, Bedarf und Lager in einer mobilen Oberfläche',
    heroEyebrow: 'Mobile Testversion',
    heroTitle: 'Spenden einfacher erfassen. Bedarf klarer sehen.',
    heroText: 'One Love verbindet öffentliche Spenden-Erfassung, Helfer-Workflow, Lagerübersicht und den Bedarf zwischen Europa und Afrika in einer klaren mobilen Test-App.',
    ctaDonate: 'Spende erfassen', ctaNeed: 'Bedarf ansehen',
    heroCard1Title: 'Sach- und Geldspenden', heroCard1Text: 'Öffentlich ohne Login erfassbar',
    heroCard2Title: 'Helferbereich', heroCard2Text: 'Fälle erfassen, prüfen und bearbeiten',
    heroCard3Title: 'Lager & Standorte', heroCard3Text: 'Afrika, Wien und Innsbruck im Blick',
    heroCard4Title: 'Später ausbaubar', heroCard4Text: 'Cloud, Login, echte Zahlungen, Reports',
    publicNeedTitle: 'Aktuell besonders gebraucht', publicNeedSub: 'Öffentliche Sicht ohne interne Lagerdetails',
    quickStartTitle: 'Schnellstart', quickStartSub: 'Für Spender, Helfer und Admin',
    quickDonate: 'Öffentliche Spende erfassen', quickHelper: 'Als Helfer einloggen', quickWarehouse: 'Lagerbereich ansehen', quickFeedback: 'Feedback / Vorschlag senden',
    homeNote: 'Diese Version ist eine klickbare mobile Struktur. Daten werden lokal im Browser gespeichert, damit wir den Ablauf zuerst schnell testen können.',
    donateTitle: 'Spende erfassen', donateSub: 'Öffentlich ohne Login, optional später mit Konto',
    tabDonor: 'Spender', tabGoods: 'Sachspende', tabMoney: 'Geldspende', tabFinish: 'Abschluss',
    sectionDonorData: 'Spenderdaten', anonymous: 'Anonym spenden', newsletter: 'Newsletter', createAccount: 'Später Konto anlegen',
    firstName: 'Vorname', lastName: 'Nachname', email: 'E-Mail', phone: 'Rufnummer', address: 'Adresse',
    nextGoods: 'Weiter zu Sachspende', sectionGoods: 'Sachspende', goodsCategory: 'Kategorie', goodsSearch: 'Artikel suchen', goodsManual: 'Artikel manuell eingeben', quantity: 'Menge / Stück', pickupLocation: 'Abgabe / Abholung', goodsNotes: 'Beschreibung / Zustand', bundleMode: 'Große Sammelspende', bundleModeText: 'Stückliste später durch Helfer ergänzen', uploadLabel: 'Fotos / Dateien', uploadZone: 'Dateien auswählen oder Fotos hinzufügen', back: 'Zurück', nextMoney: 'Weiter zu Geldspende',
    sectionMoney: 'Geldspende', amount: 'Betrag', paymentType: 'Zahlungsart', taxNumber: 'Steuernummer', receiptRef: 'Beleg / Referenz', moneyUpload: 'Beleg / Foto hochladen', moneyUploadZone: 'Beleg oder Barspenden-Foto hinzufügen', moneyNote: 'In dieser Testversion wird noch keine echte Zahlungsabwicklung durchgeführt. Wir testen nur Struktur, Felder und Ablauf.', nextFinish: 'Weiter zum Abschluss',
    sectionFinish: 'Abschluss', finalNotes: 'Zusätzliche Anmerkung', signatureLabel: 'Unterschrift', signatureNote: 'Mit Finger, Maus oder Stift unterschreiben.', clearSignature: 'Unterschrift löschen', saveDonation: 'Fall lokal speichern',
    needTitle: 'Öffentlicher Bedarf', needSub: 'Nur relevante Bedarfe, ohne interne Lagerdetails', needFooter: 'Falls etwas derzeit nicht gebraucht wird, sollte es öffentlich gar nicht oder nur mit Hinweis spendbar sein. Genau das ist hier vorbereitet.',
    helperLoginTitle: 'Helfer / Admin Login', helperLoginSub: 'Demo-Zugang für die Testversion', demoLogin: 'Demo: helper@onelove.test / 1234 · admin@onelove.test / 1234', password: 'Passwort', login: 'Einloggen', helperAreaTitle: 'Helferbereich', logout: 'Logout', cases: 'Fälle', capture: 'Erfassung', suggest: 'Vorschläge', events: 'Events', captureNote: 'Kurze Helfer-Notiz', helperCreateCase: 'Testfall anlegen', suggestCategory: 'Neue Kategorie / Verbesserung vorschlagen', suggestReason: 'Begründung', sendSuggestion: 'Vorschlag speichern', eventTitle: 'Event / Konzert', eventDate: 'Datum', eventPlace: 'Ort', tipConcept: 'Trinkgeld-Idee', saveEvent: 'Event speichern',
    warehouseTitle: 'Lager & Standorte', warehouseSub: 'Testansicht für Afrika, Wien und Innsbruck', feedbackTitle: 'Feedback & App-Ideen', feedbackSub: 'Direkter Platz für Verbesserungen und Hinweise', feedbackType: 'Art', feedbackMessage: 'Nachricht', saveFeedback: 'Feedback speichern',
    navHome: 'Start', navDonate: 'Spende', navHelper: 'Helfer', navWarehouse: 'Lager',
    needHigh: 'hoch', needMedium: 'mittel', needLow: 'gering', noNeed: 'Derzeit kein öffentlicher Bedarf',
    caseSaved: 'Fall lokal gespeichert. In der echten Version würde dieser Fall an Helfer/Admin/Lager weitergegeben.',
    loginOk: 'Login erfolgreich. Testbereich geöffnet.', loginFail: 'Login nicht erkannt. Nutze die Demo-Zugänge.',
    feedbackSaved: 'Gespeichert.',
    helperCaseCreated: 'Neuer Testfall wurde angelegt.',
    roleHelper: 'Helfer', roleAdmin: 'Admin',
    status_new: 'Neu', status_checked: 'Geprüft', status_pickup: 'Abholung geplant', status_received: 'Eingegangen', status_warehouse: 'Im Lager', status_sent: 'Weitergegeben', status_done: 'Abgeschlossen', status_rejected: 'Abgelehnt',
    stockLow: 'Bestand niedrig', stockOk: 'Bestand ok', stockHigh: 'Genug vorhanden',
    eventSaved: 'Event gespeichert.',
    publicBlocked: 'Derzeit öffentlich gesperrt, weil aktuell kein Bedarf besteht.',
  },
  en: {
    brandSub: 'Donations, needs and inventory in one mobile interface',
    heroEyebrow: 'Mobile test version',
    heroTitle: 'Capture donations faster. See needs more clearly.',
    heroText: 'One Love combines public donation entry, helper workflow, warehouse overview and cross-region needs between Europe and Africa in one clear mobile test app.',
    ctaDonate: 'Capture donation', ctaNeed: 'See needs',
    heroCard1Title: 'Goods and money donations', heroCard1Text: 'Public entry without login',
    heroCard2Title: 'Helper area', heroCard2Text: 'Capture, review and edit cases',
    heroCard3Title: 'Warehouses & locations', heroCard3Text: 'Africa, Vienna and Innsbruck in view',
    heroCard4Title: 'Ready to grow', heroCard4Text: 'Cloud, login, real payments, reports',
    publicNeedTitle: 'Currently most needed', publicNeedSub: 'Public view without internal stock details',
    quickStartTitle: 'Quick start', quickStartSub: 'For donors, helpers and admin',
    quickDonate: 'Public donation entry', quickHelper: 'Login as helper', quickWarehouse: 'View warehouse area', quickFeedback: 'Send feedback / idea',
    homeNote: 'This version is a clickable mobile structure. Data is stored locally in the browser so we can quickly test the flow first.',
    donateTitle: 'Capture donation', donateSub: 'Public without login, optional account later',
    tabDonor: 'Donor', tabGoods: 'Goods', tabMoney: 'Money', tabFinish: 'Finish',
    sectionDonorData: 'Donor data', anonymous: 'Donate anonymously', newsletter: 'Newsletter', createAccount: 'Create account later',
    firstName: 'First name', lastName: 'Last name', email: 'Email', phone: 'Phone', address: 'Address',
    nextGoods: 'Continue to goods', sectionGoods: 'Goods donation', goodsCategory: 'Category', goodsSearch: 'Search item', goodsManual: 'Enter item manually', quantity: 'Quantity', pickupLocation: 'Drop-off / pickup', goodsNotes: 'Description / condition', bundleMode: 'Large bundle donation', bundleModeText: 'Detailed list to be completed later by helper', uploadLabel: 'Photos / files', uploadZone: 'Choose files or add photos', back: 'Back', nextMoney: 'Continue to money',
    sectionMoney: 'Money donation', amount: 'Amount', paymentType: 'Payment type', taxNumber: 'Tax number', receiptRef: 'Receipt / reference', moneyUpload: 'Upload receipt / photo', moneyUploadZone: 'Add receipt or cash donation photo', moneyNote: 'This test version does not process real payments yet. We are only testing structure, fields and flow.', nextFinish: 'Continue to finish',
    sectionFinish: 'Finish', finalNotes: 'Additional note', signatureLabel: 'Signature', signatureNote: 'Sign with finger, mouse or pen.', clearSignature: 'Clear signature', saveDonation: 'Save case locally',
    needTitle: 'Public needs', needSub: 'Only relevant needs, without internal warehouse details', needFooter: 'If something is not needed right now, it should not be publicly donated or only with a note. This logic is prepared here.',
    helperLoginTitle: 'Helper / Admin login', helperLoginSub: 'Demo access for the test version', demoLogin: 'Demo: helper@onelove.test / 1234 · admin@onelove.test / 1234', password: 'Password', login: 'Login', helperAreaTitle: 'Helper area', logout: 'Logout', cases: 'Cases', capture: 'Capture', suggest: 'Suggestions', events: 'Events', captureNote: 'Short helper note', helperCreateCase: 'Create test case', suggestCategory: 'Suggest new category / improvement', suggestReason: 'Reason', sendSuggestion: 'Save suggestion', eventTitle: 'Event / concert', eventDate: 'Date', eventPlace: 'Place', tipConcept: 'Tip concept', saveEvent: 'Save event',
    warehouseTitle: 'Warehouse & locations', warehouseSub: 'Test view for Africa, Vienna and Innsbruck', feedbackTitle: 'Feedback & app ideas', feedbackSub: 'Direct place for improvements and notes', feedbackType: 'Type', feedbackMessage: 'Message', saveFeedback: 'Save feedback',
    navHome: 'Home', navDonate: 'Donate', navHelper: 'Helper', navWarehouse: 'Warehouse',
    needHigh: 'high', needMedium: 'medium', needLow: 'low', noNeed: 'No public need right now',
    caseSaved: 'Case saved locally. In the real version this case would be passed to helpers/admin/warehouse.',
    loginOk: 'Login successful. Test area opened.', loginFail: 'Login not recognized. Use the demo credentials.',
    feedbackSaved: 'Saved.', helperCaseCreated: 'New test case created.', roleHelper: 'Helper', roleAdmin: 'Admin',
    status_new: 'New', status_checked: 'Checked', status_pickup: 'Pickup planned', status_received: 'Received', status_warehouse: 'In warehouse', status_sent: 'Forwarded', status_done: 'Completed', status_rejected: 'Rejected',
    stockLow: 'Low stock', stockOk: 'Stock ok', stockHigh: 'Enough in stock', eventSaved: 'Event saved.', publicBlocked: 'Currently blocked publicly because there is no active need.'
  }
};

const categories = [
  { id: 'clothing', need: 'medium', publicEnabled: true },
  { id: 'shoes', need: 'high', publicEnabled: true },
  { id: 'school', need: 'high', publicEnabled: true },
  { id: 'books', need: 'low', publicEnabled: true },
  { id: 'toys', need: 'medium', publicEnabled: true },
  { id: 'electronics', need: 'medium', publicEnabled: true },
  { id: 'phones', need: 'high', publicEnabled: true },
  { id: 'hygiene', need: 'high', publicEnabled: true },
  { id: 'household', need: 'medium', publicEnabled: true },
  { id: 'baby', need: 'high', publicEnabled: true },
  { id: 'medical', need: 'medium', publicEnabled: true },
  { id: 'other', need: 'low', publicEnabled: true },
  { id: 'laptops', need: 'low', publicEnabled: false },
];

const categoryNames = {
  de: { clothing:'Kleidung', shoes:'Schuhe', school:'Schulmaterial', books:'Bücher', toys:'Spielzeug', electronics:'Elektronik', phones:'Handys', hygiene:'Hygieneartikel', household:'Haushaltswaren', baby:'Babyartikel', medical:'Medizinische Hilfsmittel', other:'Sonstiges', laptops:'Laptops' },
  en: { clothing:'Clothing', shoes:'Shoes', school:'School supplies', books:'Books', toys:'Toys', electronics:'Electronics', phones:'Phones', hygiene:'Hygiene items', household:'Household goods', baby:'Baby items', medical:'Medical aids', other:'Other', laptops:'Laptops' }
};

const paymentTypes = {
  de: ['Bitte wählen', 'Bar', 'Überweisung', 'Karte', 'Später online'],
  en: ['Please select', 'Cash', 'Bank transfer', 'Card', 'Later online']
};

const dropoffPoints = {
  de: ['Wien', 'Innsbruck', 'Afrika-Lager', 'Abholung durch Helfer'],
  en: ['Vienna', 'Innsbruck', 'Africa warehouse', 'Pickup by helper']
};

const feedbackTypes = {
  de: ['App-Idee', 'Fehler', 'Formular verbessern', 'Workflow', 'Sonstiges'],
  en: ['App idea', 'Bug', 'Improve form', 'Workflow', 'Other']
};

const statuses = ['new','checked','pickup','received','warehouse','sent','done','rejected'];

function defaultDB(){
  return {
    cases: [
      { id:'CASE-00124', donor:'Anonym', category:'phones', quantity:2, location:'Wien', status:'new', note:'2 Android-Handys, funktionsfähig', source:'public' },
      { id:'CASE-00125', donor:'Miriam K.', category:'school', quantity:24, location:'Innsbruck', status:'checked', note:'Hefte und Stifte', source:'helper' },
      { id:'CASE-00126', donor:'David S.', category:'hygiene', quantity:15, location:'Afrika-Lager', status:'warehouse', note:'Hygienepakete angekommen', source:'helper' },
    ],
    feedback: [],
    suggestions: [],
    events: [
      { title:'One Love Acoustic Night', date:'2026-04-10', place:'Wien', tip:'Pro Getränk 0,50 € für One Love' }
    ],
    warehouses: [
      { name:'Afrika-Lager', status:'low', items:['Hygieneartikel', 'Schulmaterial', 'Babyartikel'] },
      { name:'Wien', status:'ok', items:['Kleidung', 'Schuhe', 'Elektronik'] },
      { name:'Innsbruck', status:'high', items:['Bücher', 'Haushaltswaren', 'Spielzeug'] },
    ]
  };
}

function loadDB(){
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultDB();
  } catch { return defaultDB(); }
}
function saveDB(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state.db)); }
function t(key){ return i18n[state.lang][key] || key; }
function qs(sel, root=document){ return root.querySelector(sel); }
function qsa(sel, root=document){ return [...root.querySelectorAll(sel)]; }
function nextCaseId(){
  const nums = state.db.cases.map(c => parseInt((c.id.match(/(\d+)/)||['0'])[0],10) || 0);
  const max = nums.length ? Math.max(...nums) : 123;
  return `CASE-${String(max+1).padStart(5,'0')}`;
}

function applyI18n(){
  qsa('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  qs('#langDe').classList.toggle('active', state.lang === 'de');
  qs('#langEn').classList.toggle('active', state.lang === 'en');
  renderSelects();
  renderNeeds();
  renderCases();
  renderWarehouses();
  renderFeedback();
  renderSuggestions();
  renderEvents();
  updateGoodsHint();
  if(state.currentUser) qs('#helperRoleLabel').textContent = `${state.currentUser.email} · ${t(state.currentUser.role === 'admin' ? 'roleAdmin' : 'roleHelper')}`;
}

function renderSelects(){
  const categorySelect = qs('#goodsCategory');
  categorySelect.innerHTML = categories.map(c => `<option value="${c.id}">${categoryNames[state.lang][c.id]}</option>`).join('');
  const paymentSelect = qs('#paymentType');
  paymentSelect.innerHTML = paymentTypes[state.lang].map((x,i)=>`<option value="${i===0?'':x}">${x}</option>`).join('');
  const dropoffSelect = qs('#dropoffPoint');
  dropoffSelect.innerHTML = dropoffPoints[state.lang].map(x=>`<option>${x}</option>`).join('');
  const feedbackSelect = qs('#feedbackType');
  feedbackSelect.innerHTML = feedbackTypes[state.lang].map(x=>`<option>${x}</option>`).join('');
}

function showScreen(id){
  state.currentScreen = id;
  qsa('.screen').forEach(s => s.classList.add('hidden'));
  qs(`#screen-${id}`).classList.remove('hidden');
  qsa('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.go === id));
  window.scrollTo({ top:0, behavior:'smooth' });
}

function showDonateTab(id){
  state.donateTab = id;
  qsa('[data-donate-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.donateTab === id));
  qsa('.donate-panel').forEach(p => p.classList.add('hidden'));
  qs(`#donate-panel-${id}`).classList.remove('hidden');
}

function showHelperTab(id){
  state.helperTab = id;
  qsa('.helper-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.helperTab === id));
  qsa('.helper-panel').forEach(p => p.classList.add('hidden'));
  qs(`#helper-panel-${id}`).classList.remove('hidden');
}

function renderNeeds(){
  const html = categories.filter(c => c.publicEnabled).slice(0,6).map(c => {
    const level = c.need;
    const hint = level === 'high' ? t('needHigh') : level === 'medium' ? t('needMedium') : t('needLow');
    return `<div class="need-item">
      <div class="need-top"><strong>${categoryNames[state.lang][c.id]}</strong><span class="badge ${level}">${hint}</span></div>
      <div class="inline-note" style="margin-top:8px">${level==='high' ? 'One Love priorisiert diese Spende aktuell.' : level==='medium' ? 'Aktuell sinnvoll und willkommen.' : 'Nur in passender Menge und nach Prüfung.'}</div>
    </div>`;
  }).join('');
  qs('#publicNeedList').innerHTML = html;
  qs('#needScreenList').innerHTML = categories.map(c => {
    const blocked = !c.publicEnabled;
    const level = c.need;
    return `<div class="need-item">
      <div class="need-top"><strong>${categoryNames[state.lang][c.id]}</strong><span class="badge ${level}">${level==='high'?t('needHigh'):level==='medium'?t('needMedium'):t('needLow')}</span></div>
      <div class="inline-note" style="margin-top:8px">${blocked ? t('publicBlocked') : (level==='high' ? 'Aktuell gerne eingeben.' : level==='medium' ? 'Aktuell möglich, Helfer prüfen danach.' : 'Derzeit eher ergänzend.')}</div>
    </div>`;
  }).join('');
}

function renderCases(){
  const list = qs('#caseList');
  list.innerHTML = state.db.cases.slice().reverse().map(c => `
    <div class="case-item">
      <div class="case-top">
        <div>
          <strong>${c.id}</strong>
          <div class="inline-note">${c.donor} · ${categoryNames[state.lang][c.category] || c.category} · ${c.quantity}</div>
        </div>
        <span class="status-pill">${t('status_' + c.status)}</span>
      </div>
      <div class="inline-note" style="margin-top:8px">${c.note || ''}</div>
      <div class="card-actions">
        ${statuses.map(s => `<button class="small-btn case-status" data-id="${c.id}" data-status="${s}">${t('status_'+s)}</button>`).join('')}
      </div>
    </div>`).join('');
  qsa('.case-status', list).forEach(btn => btn.onclick = () => {
    const item = state.db.cases.find(c => c.id === btn.dataset.id);
    if(!item) return;
    item.status = btn.dataset.status;
    saveDB();
    renderCases();
  });
}

function renderWarehouses(){
  qs('#warehouseList').innerHTML = state.db.warehouses.map(w => `
    <div class="warehouse-item">
      <div class="warehouse-top">
        <div>
          <strong>${w.name}</strong>
          <div class="inline-note">${w.items.join(' · ')}</div>
        </div>
        <span class="badge ${w.status==='low'?'high':w.status==='ok'?'medium':'low'}">${w.status==='low'?t('stockLow'):w.status==='ok'?t('stockOk'):t('stockHigh')}</span>
      </div>
    </div>`).join('');
}

function renderFeedback(){
  qs('#feedbackList').innerHTML = state.db.feedback.slice().reverse().map(f => `
    <div class="feedback-item"><strong>${f.type}</strong><div class="inline-note" style="margin-top:6px">${f.message}</div></div>`).join('') || `<div class="inline-note">–</div>`;
}
function renderSuggestions(){
  qs('#suggestionList').innerHTML = state.db.suggestions.slice().reverse().map(s => `
    <div class="feedback-item"><strong>${s.title}</strong><div class="inline-note" style="margin-top:6px">${s.reason}</div></div>`).join('') || `<div class="inline-note">–</div>`;
}
function renderEvents(){
  qs('#eventList').innerHTML = state.db.events.slice().reverse().map(e => `
    <div class="feedback-item"><strong>${e.title}</strong><div class="inline-note" style="margin-top:6px">${e.date} · ${e.place}<br>${e.tip}</div></div>`).join('') || `<div class="inline-note">–</div>`;
}

function updateGoodsHint(){
  const current = categories.find(c => c.id === qs('#goodsCategory').value) || categories[0];
  const hint = qs('#goodsNeedHint');
  if(current.publicEnabled){
    hint.textContent = current.need === 'high' ? 'Aktuell ausdrücklich benötigt.' : current.need === 'medium' ? 'Aktuell grundsätzlich sinnvoll.' : 'Nur ergänzend und nach Prüfung sinnvoll.';
    hint.style.color = 'var(--muted)';
  } else {
    hint.textContent = t('publicBlocked');
    hint.style.color = 'var(--danger)';
  }
}

function filePreview(input, target){
  const files = [...input.files].map(f => `<div class="preview-item"><span>${f.name}</span><span>${Math.max(1, Math.round(f.size/1024))} KB</span></div>`).join('');
  target.innerHTML = files;
}

function getDonationPayload(){
  return {
    id: nextCaseId(),
    donor: qs('#anonymous').checked ? 'Anonym' : `${qs('#firstName').value} ${qs('#lastName').value}`.trim() || 'Ohne Namen',
    category: qs('#goodsCategory').value,
    quantity: Number(qs('#quantity').value || 1),
    location: qs('#dropoffPoint').value,
    status: 'new',
    note: [qs('#goodsManual').value, qs('#goodsNotes').value, qs('#finalNotes').value].filter(Boolean).join(' · '),
    source: 'public',
  };
}

function resetDonationForm(){
  ['firstName','lastName','email','phone','address','goodsSearch','goodsManual','goodsNotes','amount','taxNumber','receiptRef','finalNotes'].forEach(id => qs('#'+id).value = '');
  ['anonymous','newsletter','createAccount','bundleMode'].forEach(id => qs('#'+id).checked = false);
  qs('#quantity').value = 1;
  qs('#goodsPreview').innerHTML = '';
  qs('#moneyPreview').innerHTML = '';
  qs('#goodsFiles').value = '';
  qs('#moneyFiles').value = '';
  clearSignature();
  qs('#saveMessage').textContent = '';
  qs('#caseNumberLabel').textContent = nextCaseId();
  showDonateTab('donor');
}

let sigCtx, sigCanvas, drawing = false;
function setupSignature(){
  sigCanvas = qs('#signatureCanvas');
  sigCtx = sigCanvas.getContext('2d');
  resizeSignature();
  ['pointerdown','pointermove','pointerup','pointerleave'].forEach(type => sigCanvas.addEventListener(type, onPointer));
  window.addEventListener('resize', resizeSignature);
}
function resizeSignature(){
  const ratio = window.devicePixelRatio || 1;
  const rect = sigCanvas.getBoundingClientRect();
  sigCanvas.width = rect.width * ratio;
  sigCanvas.height = rect.height * ratio;
  sigCtx.scale(ratio, ratio);
  sigCtx.lineWidth = 2;
  sigCtx.lineCap = 'round';
  sigCtx.strokeStyle = '#5f4738';
}
function canvasPoint(e){
  const rect = sigCanvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}
function onPointer(e){
  if(e.type === 'pointerdown'){
    drawing = true;
    const p = canvasPoint(e);
    sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y);
    return;
  }
  if(!drawing) return;
  if(e.type === 'pointermove'){
    const p = canvasPoint(e);
    sigCtx.lineTo(p.x, p.y); sigCtx.stroke();
  } else {
    drawing = false;
  }
}
function clearSignature(){ sigCtx && sigCtx.clearRect(0,0,sigCanvas.width,sigCanvas.height); }

function bindEvents(){
  qs('#langDe').onclick = () => { state.lang = 'de'; applyI18n(); };
  qs('#langEn').onclick = () => { state.lang = 'en'; applyI18n(); };

  qsa('[data-go]').forEach(btn => btn.onclick = () => showScreen(btn.dataset.go));
  qsa('[data-donate-tab]').forEach(btn => btn.onclick = () => showDonateTab(btn.dataset.donateTab));
  qsa('.next-donate').forEach(btn => btn.onclick = () => showDonateTab(btn.dataset.next));
  qsa('[data-back]').forEach(btn => btn.onclick = () => showDonateTab(btn.dataset.back));
  qsa('.helper-tab').forEach(btn => btn.onclick = () => showHelperTab(btn.dataset.helperTab));

  qs('#goodsCategory').addEventListener('change', updateGoodsHint);
  qs('#goodsFiles').addEventListener('change', e => filePreview(e.target, qs('#goodsPreview')));
  qs('#moneyFiles').addEventListener('change', e => filePreview(e.target, qs('#moneyPreview')));
  qs('#clearSignature').onclick = clearSignature;

  qs('#saveDonation').onclick = () => {
    const payload = getDonationPayload();
    state.db.cases.push(payload);
    saveDB();
    renderCases();
    qs('#saveMessage').textContent = t('caseSaved');
    qs('#caseNumberLabel').textContent = payload.id;
  };

  qs('#loginButton').onclick = () => {
    const email = qs('#loginEmail').value.trim().toLowerCase();
    const pw = qs('#loginPassword').value.trim();
    if((email === 'helper@onelove.test' || email === 'admin@onelove.test') && pw === '1234'){
      state.currentUser = { email, role: email.startsWith('admin') ? 'admin' : 'helper' };
      qs('#helperLoginPanel').classList.add('hidden');
      qs('#helperAppPanel').classList.remove('hidden');
      qs('#helperRoleLabel').textContent = `${email} · ${t(state.currentUser.role === 'admin' ? 'roleAdmin' : 'roleHelper')}`;
      qs('#loginMessage').textContent = t('loginOk');
    } else {
      qs('#loginMessage').textContent = t('loginFail');
    }
  };

  qs('#logoutButton').onclick = () => {
    state.currentUser = null;
    qs('#helperLoginPanel').classList.remove('hidden');
    qs('#helperAppPanel').classList.add('hidden');
    qs('#loginEmail').value = '';
    qs('#loginPassword').value = '';
  };

  qs('#helperCreateCase').onclick = () => {
    state.db.cases.push({ id: nextCaseId(), donor: 'Abholung durch Helfer', category:'other', quantity:1, location:'Wien', status:'pickup', note:qs('#helperCaptureNote').value || 'Neuer Testfall', source:'helper' });
    saveDB(); renderCases(); qs('#helperCaptureNote').value='';
    showHelperTab('cases');
  };

  qs('#sendSuggestion').onclick = () => {
    const title = qs('#suggestTitle').value.trim();
    const reason = qs('#suggestReason').value.trim();
    if(!title || !reason) return;
    state.db.suggestions.push({ title, reason }); saveDB(); renderSuggestions();
    qs('#suggestTitle').value=''; qs('#suggestReason').value='';
  };

  qs('#saveEvent').onclick = () => {
    const title = qs('#eventTitleInput').value.trim();
    if(!title) return;
    state.db.events.push({ title, date:qs('#eventDateInput').value || '-', place:qs('#eventPlaceInput').value || '-', tip:qs('#tipIdeaInput').value || '-' });
    saveDB(); renderEvents();
    qs('#eventTitleInput').value=''; qs('#eventDateInput').value=''; qs('#eventPlaceInput').value=''; qs('#tipIdeaInput').value='';
  };

  qs('#saveFeedback').onclick = () => {
    const type = qs('#feedbackType').value;
    const message = qs('#feedbackMessageInput').value.trim();
    if(!message) return;
    state.db.feedback.push({ type, message }); saveDB(); renderFeedback();
    qs('#feedbackMessageInput').value = '';
  };

  qs('#anonymous').addEventListener('change', () => {
    const disabled = qs('#anonymous').checked;
    ['firstName','lastName','email','phone','address','createAccount','newsletter'].forEach(id => {
      const el = qs('#'+id);
      if(el.type === 'checkbox'){ el.disabled = disabled; if(disabled) el.checked = false; }
      else el.disabled = disabled;
    });
  });
}

function registerSW(){
  if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
}

function init(){
  renderSelects();
  applyI18n();
  bindEvents();
  setupSignature();
  renderNeeds();
  renderCases();
  renderWarehouses();
  renderFeedback();
  renderSuggestions();
  renderEvents();
  qs('#caseNumberLabel').textContent = nextCaseId();
  showScreen('home');
  registerSW();
}

document.addEventListener('DOMContentLoaded', init);
