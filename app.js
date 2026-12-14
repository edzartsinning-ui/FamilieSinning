(() => {
  const api = (window.FAMILIE_API_URL || '').replace(/\/$/, '');
  const $ = (id) => document.getElementById(id);
  // All artwork is embedded. No requests to third-party font or image services.
  const repeat = (n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const circle = (x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const star = (x,y,size,c)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') scale('+size/50+')" d="M0 -50Q5 -5 42 0Q5 5 0 50Q-5 5 -42 0Q-5 -5 0 -50Z"/>';
  const designs = {
    neon:['Neonparty','100720 fffafc c6b8d4 ff198b 00e9ee 211035 ffffff','system-ui','25px',
      '<g fill="none" stroke-width="3"><rect x="68" y="46" width="270" height="230" rx="68" stroke="#00e9ee" transform="rotate(-20 200 160)"/><rect x="98" y="70" width="210" height="180" rx="54" stroke="#ff198b" transform="rotate(18 200 160)"/></g>'+star(200,158,80,'#ffe15b')+star(309,48,29,'#ff198b')+star(57,242,22,'cyan')],
    garden:['Cherry Pop','fff0f2 771d35 8e4759 b5123c 9a2848 fffafb ffffff','Avenir Next,system-ui','28px', '<path d="M120 189Q115 69 249 32Q208 80 275 177" fill="none" stroke="#48724d" stroke-width="9"/><path d="M203 57Q230 0 295 30Q260 88 203 57" fill="#73956a"/>'+circle(116,213,72,'#b5123c')+circle(280,209,71,'#dc2852')+'<path d="M73 198Q75 165 101 163M240 191Q244 161 267 160" fill="none" stroke="#ffd8dc" stroke-width="12" stroke-linecap="round"/>'+star(204,163,19,'#ec9fab')],
    coast:['Sunset Glow','fff0e7 73275c 86546d b33064 8d3c81 fff9f3 ffffff','Avenir Next,system-ui','32px', '<defs><linearGradient id="glow" x2="0" y2="1"><stop stop-color="#ffce91"/><stop offset=".5" stop-color="#ff8d97"/><stop offset="1" stop-color="#b99ae9"/></linearGradient></defs>'+circle(200,150,132,'url(#glow)')+'<path d="M20 221Q100 163 200 222T380 221V320H20Z" fill="#c6a0db"/><path d="M0 266Q90 221 200 266T400 266V320H0Z" fill="#9f75c1"/>'+star(307,60,31,'#fff7dd')+star(73,119,21,'#fff7dd')],
    groove:['Disco Mirror','20132d fff1fc dec8e3 e2afff f5c3eb 35213f 27122f','Avenir Next,system-ui','24px', '<defs><radialGradient id="mirror"><stop stop-color="white"/><stop offset=".5" stop-color="#e4d7ed"/><stop offset="1" stop-color="#775a92"/></radialGradient><clipPath id="ball"><circle cx="200" cy="158" r="115"/></clipPath></defs><path d="M200 0V43" stroke="#eee" stroke-width="3"/>'+circle(200,158,115,'url(#mirror)')+'<g clip-path="url(#ball)" stroke="#75627c" fill="none" stroke-width="2">'+repeat(9,i=>'<ellipse cx="200" cy="158" rx="'+(12+i*13)+'" ry="115"/>')+repeat(10,i=>'<path d="M70 '+(54+i*24)+'H330"/>')+'</g>'+star(112,91,45,'white')+star(322,219,38,'#f8bce6')+star(64,244,20,'#bfb0ff')],
    alpine:['Chrome Hearts','201932 fff3ff d9c7e9 e4b5ff b7eaff 332442 251832','Avenir Next,system-ui','32px', '<defs><linearGradient id="heartmetal" x2=".3" y2="1"><stop stop-color="#cba3ff"/><stop offset=".25" stop-color="white"/><stop offset=".46" stop-color="#9ad7f7"/><stop offset=".55" stop-color="#73609a"/><stop offset=".7" stop-color="#ffdcff"/><stop offset="1" stop-color="#a595de"/></linearGradient></defs><g transform="rotate(-13 200 160)">'+"<path d=\"M200 269C166 239 70 181 70 112C70 32 164 25 200 88C236 25 330 32 330 112C330 181 234 239 200 269Z\""+' fill="url(#heartmetal)" stroke="#efd6ff" stroke-width="3"/></g>'+star(331,77,44,'#e6faff')+star(67,238,32,'#d7baff')],
    gala:['Goldene Nacht','101422 fff8e9 ded4c3 ebc681 f4da9f 1b2032 171626','Georgia,serif','0px',
      repeat(9,i=>'<path fill="none" stroke="#dcb573" stroke-width="1.4" d="M200 '+(5+i*10)+'L'+(360-i*10)+' 160L200 '+(315-i*10)+'L'+(40+i*10)+' 160Z"/>')+circle(200,160,79,'#101422')+star(200,160,69,'#ffe6a9')+repeat(8,i=>star(30+(i*73)%350,20+(i*31)%280,8+i,'#f8d896'))],
    pixel:['Coquette Night','fff4e8 691b37 885066 8b2046 9b3864 fffaf4 ffffff','Georgia,serif','18px', '<g fill="#8b2046" stroke="#b65c7b" stroke-width="3"><path d="M194 140C50 -13 8 103 80 156C110 178 170 153 194 140ZM206 140C350 -13 392 103 320 156C290 178 230 153 206 140Z"/><path d="M188 148Q183 249 98 273L144 280L154 315Q232 242 202 149Z"/><path d="M212 148Q217 249 302 273L256 280L246 315Q168 242 198 149Z"/><ellipse cx="200" cy="140" rx="23" ry="30"/></g>'+repeat(9,i=>circle(35+i*42,30+(i%2)*13,5,'#caa873'))],
    party:['Luftballons','fff4e9 432462 624672 93277c 075f87 ffffff ffffff','ui-rounded,system-ui','32px',
      repeat(30,i=>'<rect x="'+(i*89%385)+'" y="'+(i*47%290)+'" width="8" height="19" rx="3" fill="'+['#fab400','#ff7061','#31aca2','#9851bc'][i%4]+'" transform="rotate('+i*41+' '+(i*89%385)+' '+(i*47%290)+')"/>')+['#ff735c','#35b6b9','#ffbd27'].map((c,i)=>'<g transform="translate('+[114,287,202][i]+' '+[121,128,85][i]+')"><path d="M0 68Q30 100 0 130T0 227" stroke="#895883" stroke-width="2" fill="none"/><ellipse rx="69" ry="82" fill="'+c+'"/><path fill="'+c+'" d="M0 75l-11 17h22Z"/><path d="M-42 -23Q-38 -45 -19 -53" fill="none" stroke="white" opacity=".7" stroke-width="12" stroke-linecap="round"/></g>').join('')]
  };
  function decorate(el,id) {
    if (!Object.hasOwn(designs,id)) id='neon';
    const [,palette,font,radius,art]=designs[id];
    el.dataset.design=id;
    ['bg','text','muted','pink','cyan','panel','ink'].forEach((v,i)=>el.style.setProperty('--'+v,'#'+palette.split(' ')[i]));
    el.style.setProperty('--heading',font);
    el.style.setProperty('--edge',radius);
    el.style.setProperty('--art','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">'+art+'</svg>')+'")');
  }
  function applyTheme(id) {
    decorate(document.body,id);
    document.querySelector('meta[name=theme-color]').content=document.body.style.getPropertyValue('--bg');
  }
  if (location.hash.startsWith('#blick=')) {
    const match = /^#blick=(\d+)\.([\w-]{43})$/.exec(location.hash);
    document.title = 'Rückmeldungen · Familie Sinning';
    document.querySelector('nav').remove();
    document.querySelector('.brand').href = './';
    document.body.classList.add("overview");
    const main = document.querySelector('main');
    main.innerHTML = '<section class="wrap form-card" style="margin:2rem auto;max-width:min(92%,640px);overflow-wrap:anywhere"><div class="kicker">Rückmeldungen</div><h2></h2><strong></strong><p class="fine" role="status"></p><div></div></section>';
    const [title,counts,info,list] = main.querySelectorAll('h2,strong,p,section > div:last-child');
    let busy = false;
    async function update() {
      if (busy || document.hidden) return;
      busy = true;
      try {
        if (!match) throw Error('Ungültiger Leselink.');
        const {title:name,people,theme} = await request('/overview?event='+match[1], 'GET', null, match[2]);
        if (document.body.dataset.design !== theme) applyTheme(theme);
        title.textContent = name;
        const yes = people.filter(p=>p.answer==='yes').length;
        const no = people.filter(p=>p.answer==='no').length;
        counts.textContent = '🟢 Zusagen '+yes+' · 🔴 Absagen '+no+' · 🟠 Offen '+(people.length-yes-no);
        list.replaceChildren(...people.map(p=>{
          const row = document.createElement('div');
          row.style.cssText = 'padding:1rem 0;border-top:1px solid #ffffff30;white-space:pre-wrap';
          const label = document.createElement('b');
          label.textContent = p.name+' · '+(p.answer==='yes'?'🟢 Zusage':p.answer==='no'?'🔴 Absage':'🟠 Offen');
          row.append(label);
          if (p.message) row.append('\n'+p.message);
          return row;
        }));
        info.textContent = 'Stand '+new Date().toLocaleTimeString('de-DE')+' · Aktualisiert sich alle 30 Sekunden';
      } catch(e) {
        title.textContent = counts.textContent = list.textContent = '';
        info.textContent = e.message;
      } finally {busy=false;}
    }
    window.addEventListener('hashchange',()=>location.reload());
    document.addEventListener('visibilitychange',update);
    setInterval(update,30000);
    update();
    return;
  }
  window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#blick=')) location.reload();});
  const status = $('status'), feedback = $('feedback'), adminStatus = $('adminStatus');
  const adminLogin = $('adminLogin'), adminPanel = $('adminPanel');
  const loginStatus = $('adminLoginStatus'), inviteeAddStatus = $('inviteeAddStatus');
  const eventSelect = $('eventSelect'), archiveSelect = $('archiveSelect');
  const eventArchive = $('eventArchive'), eventForm = $('eventForm');
  const eventContents = $('eventContents'), eventStatus = $('eventStatus');
  const eventWebsiteField = $('eventWebsiteField');
  const eventFields = ['title', 'date', 'time', 'place', 'activity', 'deadline', 'restFrom'];
  const adminDetails = $('verwaltung').querySelector('details');

  function openAdminFromHash() {
    if (location.hash === '#verwaltung') adminDetails.open = true;
  }
  window.addEventListener('hashchange', openAdminFromHash);
  openAdminFromHash();

  const rsvpForm = $('rsvpForm');
  const guestLead = document.querySelector('.lead');
  const guestWebsite = $('guestWebsite');
  const signupDeadline = $('signupDeadline');
  const defaultLead = guestLead.textContent;
  const defaultDeadline = signupDeadline.textContent;
  let guestToken = sessionStorage.getItem('familie_guest') || '';
  let guestVerified = false;
  let guestRequest = 0;
  let adminToken = sessionStorage.getItem('familie_admin') || '';
  let eventId = null;
  let eventSelection = 0;
  async function request(path, method = 'GET', body, token) {
    if (!api) throw new Error('Die Anmeldung ist noch nicht freigeschaltet.');
    let r;
    try {
      r = await fetch(api + path, {method, headers: {'Content-Type':'application/json', ...(token ? {Authorization: `Bearer ${token}`} : {})}, body: body ? JSON.stringify(body) : undefined, cache:'no-store'});
    } catch {
      throw new Error('Der Anmeldeserver ist gerade nicht erreichbar. Bitte versuche es erneut.');
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      const error = new Error(data.error || 'Die Anfrage konnte nicht verarbeitet werden.');
      if (r.status === 401 && path.startsWith('/admin/') && token && token === adminToken) {
        endAdminSession();
        showError(loginStatus, new Error('Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.'));
      }
      throw error;
    }
    return data;
  }
  function showError(el, err) { el.textContent = err.message || String(err); el.style.color = '#ff8aaf'; }
  const savedAnswer = document.createElement('p');
  savedAnswer.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere';
  savedAnswer.setAttribute('role','status');
  rsvpForm.before(savedAnswer);
  const sendButton = rsvpForm.querySelector('button[type=submit]');
  const firstLabel = sendButton.textContent;
  function showSaved(r, closed) {
    savedAnswer.hidden = !r;
    savedAnswer.textContent = r ? (r.answer === 'yes' ? '🟢 Du hast bereits zugesagt.' : '🔴 Du hast bereits abgesagt.') +
      (closed && r.message ? '\nDeine Nachricht\n' + r.message : '') : '';
    sendButton.textContent = r ? 'Antwort ändern' : firstLabel;
  }
  function renderStatus(data) {
    if (guestVerified) showSaved(data.ownRsvp, data.status === 'closed');
    const state = data.status;
    status.textContent = state === 'open' ? 'Anmeldung geöffnet' : state === 'closed' ? 'Anmeldung geschlossen. Die Veranstaltungsinfos bleiben verfügbar.' : 'Diese Veranstaltung ist beendet. Bis zum nächsten Mal!';
    rsvpForm.hidden = state !== 'open' || !guestVerified;
    $('accessNotice').hidden = state === 'rest' || guestVerified;
    if (state === 'rest') hideGuestDetails();
  }

  function hideGuestDetails() {
    applyTheme('neon');
    guestVerified = false;
    $('defaultHeading').hidden = false;
    $('guestHeading').hidden = true;
    $('guestName').textContent = '';
    $('inviteeName').textContent = '';
    $('signupHeading').textContent = 'Bist du dabei?';
    $('infos').hidden = true;
    guestWebsite.hidden = true;
    guestWebsite.removeAttribute('href');
    guestLead.textContent = defaultLead;
    signupDeadline.textContent = defaultDeadline;
    rsvpForm.hidden = true;
    rsvpForm.reset();
    showSaved(null);
    feedback.textContent = '';
  }

  async function refresh() {
    const attempt = guestRequest;
    try {
      const data = guestVerified
        ? await request('/guest/event', 'GET', null, guestToken)
        : await request('/status');
      if (attempt === guestRequest) renderStatus(data);
    } catch (err) {
      if (attempt !== guestRequest) return;
      if (guestVerified) hideGuestDetails();
      showError(status, err);
    }
  }

  function showGuestDetails(data) {
    const {name, event} = data;
    applyTheme(event.theme);
    const dateFormat = new Intl.DateTimeFormat('de-DE', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin'
    });
    const deadlineFormat = new Intl.DateTimeFormat('de-DE', {
      day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Berlin'
    });
    const cards = document.querySelectorAll('.card');
    cards[0].querySelector('strong').textContent = dateFormat.format(new Date(event.date + 'T12:00:00Z'));
    cards[0].querySelector('p').textContent = 'Treffen um ' + event.time + ' Uhr';
    cards[1].querySelector('strong').textContent = event.place;
    cards[2].querySelector('strong').textContent = event.activity;
    guestLead.textContent = event.title + ' – ' + event.activity + '.';
    signupDeadline.textContent = 'Bitte antworte bis einschließlich ' + deadlineFormat.format(new Date(event.deadline + 'T12:00:00Z')) + '.';
    $('guestName').textContent = name;
    $('inviteeName').textContent = name;
    $('signupHeading').textContent = 'Bist du dabei, ' + name + '?';
    $('defaultHeading').hidden = true;
    $('guestHeading').hidden = false;
    $('infos').hidden = false;
    if (typeof event.websiteUrl === 'string' && /^https?:\/\//i.test(event.websiteUrl)) {
      guestWebsite.href = event.websiteUrl;
      guestWebsite.hidden = false;
    }
    if (data.ownRsvp && data.status === 'open') {
      rsvpForm.elements.namedItem('answer').value = data.ownRsvp.answer;
      $('message').value = data.ownRsvp.message || '';
    }
    guestVerified = true;
    renderStatus(data);
  }

  async function openInvitation() {
    const personalLink = location.hash.startsWith('#invite=');
    const invite = personalLink ? location.hash.slice(8) : '';
    const attempt = ++guestRequest;
    hideGuestDetails();
    feedback.textContent = '';
    if (personalLink) {
      history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      guestToken = '';
      sessionStorage.removeItem('familie_guest');
    }
    if (!personalLink && !guestToken) {
      await refresh();
      return;
    }

    try {
      let token = guestToken;
      if (personalLink) token = (await request('/guest/login', 'POST', {invite})).token;
      if (attempt !== guestRequest) return;
      const data = await request('/guest/event', 'GET', null, token);
      if (attempt !== guestRequest) return;
      showGuestDetails(data);
      if (personalLink) $('guestHeading').focus({ preventScroll: true });
      guestToken = token;
      sessionStorage.setItem('familie_guest', token);
    } catch (err) {
      if (attempt !== guestRequest) return;
      guestToken = '';
      sessionStorage.removeItem('familie_guest');
      showError(feedback, err);
      await refresh();
    }
  }
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#invite=')) openInvitation();
  });

  rsvpForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!guestVerified) return;
    const attempt = guestRequest;
    const answer = new FormData(rsvpForm).get('answer');
    const message = $('message').value.trim();
    const button = e.submitter || rsvpForm.querySelector('button');
    button.disabled = true;
    feedback.textContent = '';
    try {
      await request('/rsvp', 'POST', {answer, message}, guestToken);
      if (attempt === guestRequest) {
        showSaved({answer,message}, false);
        feedback.style.color = '#00e9ee';
        feedback.textContent = answer === 'yes' ? 'Deine Zusage wurde gespeichert.' : 'Deine Absage wurde gespeichert.';
      }
    } catch (err) {
      if (attempt === guestRequest) {
        showError(feedback, err);
        await refresh();
      }
    } finally {
      button.disabled = false;
    }
  });

  const sharing = document.createElement('div');
  sharing.innerHTML = '<h3>Rückmeldungen teilen</h3><p class="fine">Wer den Link hat, kann Namen, Antworten und Nachrichten dieser Veranstaltung lesen. Bitte nur privat weitergeben.</p><div class="admin-actions"><button type="button" class="button primary" data-method="POST">Rückmeldungslink kopieren</button><button type="button" class="button ghost" data-method="PUT">Link erneuern</button><button type="button" class="button ghost" data-method="DELETE">Link deaktivieren</button></div><p role="status" class="fine"></p>';
  $('eventPeople').prepend(sharing);
  const notice = sharing.querySelector('[role=status]');
  sharing.onclick = async e=>{
    const method = e.target.dataset.method;
    if (!method || (method!=='POST' && !confirm('Der bisherige Link wird ungültig. Fortfahren?'))) return;
    const selection = eventSelection, id = eventId;
    const buttons = sharing.querySelectorAll('button');
    buttons.forEach(b=>b.disabled=true);
    notice.textContent = 'Bitte warten …';
    try {
      const result = await eventRequest('/admin/share',id,method);
      if (selection!==eventSelection) return;
      if (method==='DELETE') {notice.textContent='Link deaktiviert.';return;}
      if (!result.key) throw Error('Link konnte nicht erstellt werden.');
      const link = location.origin+location.pathname+'#blick='+id+'.'+result.key;
      try {
        await navigator.clipboard.writeText(link);
        if(selection===eventSelection) notice.textContent='Rückmeldungslink kopiert.';
      } catch {
        if(selection!==eventSelection) return;
        const input = document.createElement('input');
        input.readOnly=true;
        input.value=link;
        notice.textContent='Bitte den Link kopieren';
        notice.append(input);
        input.select();
      }
    } catch(err) {if(selection===eventSelection) showError(notice,err);}
    finally {buttons.forEach(b=>b.disabled=false);}
  };
  function endAdminSession() {
    notice.replaceChildren();
    eventSelection++;
    eventId = null;
    eventContents.hidden = true;
    adminToken = '';
    sessionStorage.removeItem('familie_admin');
    adminPanel.hidden = true;
    adminLogin.hidden = false;
    loginStatus.textContent = '';
    inviteeAddStatus.textContent = '';
    $('generatedLink').replaceChildren();
  }

  adminLogin.addEventListener('submit', async e => {
    e.preventDefault();
    const button = e.submitter || adminLogin.querySelector('button');
    const password = $('adminPassword');
    button.disabled = true;
    loginStatus.style.color = '';
    loginStatus.textContent = 'Anmeldung läuft …';
    try {
      const data = await request('/admin/login', 'POST', {password: password.value});
      adminToken = data.token;
      sessionStorage.setItem('familie_admin', adminToken);
      password.value = '';
      await loadAdmin();
      loginStatus.textContent = '';
    } catch (err) {
      if (loginStatus.textContent === 'Anmeldung läuft …') showError(loginStatus, err);
    } finally {
      button.disabled = false;
    }
  });
  $('logout').addEventListener('click', endAdminSession);

  const eventDate = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Berlin'
  });

  function eventRequest(path, id, method, data) {
    return request(path + '?event=' + encodeURIComponent(id), method, data, adminToken);
  }

  function fillEventSelect(select, events, emptyText) {
    const placeholder = new Option(events.length ? 'Veranstaltung auswählen' : emptyText, '');
    placeholder.disabled = true;
    const options = events.map(event => {
      const date = eventDate.format(new Date(event.date + 'T12:00:00Z'));
      const label = date + ' · ' + event.title + (event.active ? '' : ' (inaktiv)');
      return new Option(label, String(event.id));
    });
    select.replaceChildren(placeholder, ...options);
    select.disabled = !events.length;
    select.value = '';
  }

  async function loadEventList(preferredId) {
    const {events, canEditWebsite, canEditTheme} = await request('/admin/events', 'GET', null, adminToken);
    eventWebsiteField.hidden = !canEditWebsite;
    picker.hidden = !canEditTheme;
    const today = new Intl.DateTimeFormat('sv-SE', {
      year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Berlin'
    }).format(new Date());
    const upcoming = events.filter(event => event.date >= today);
    const archived = events.filter(event => event.date < today).reverse();
    fillEventSelect(eventSelect, upcoming, 'Keine bevorstehenden Veranstaltungen');
    fillEventSelect(archiveSelect, archived, 'Keine vergangenen Veranstaltungen');
    $('eventArchiveLabel').textContent = `Archiv (${archived.length})`;
    const preferred = events.find(event => event.id === preferredId);
    return preferred?.id ?? upcoming[0]?.id ?? null;
  }

  async function loadAdmin() {
    const id = await loadEventList(eventId);
    adminPanel.hidden = false;
    adminLogin.hidden = true;
    if (id !== null) await selectEvent(id);
    else eventArchive.open = false;
  }

  const picker=document.createElement('fieldset');
  picker.hidden=true;
  picker.className='picker';
  picker.innerHTML='<legend>Design der Feier</legend><p class="fine">Gilt nach dem Speichern für alle Einladungen und den Rückmeldungslink dieser Feier.</p><div class="options"></div><div class="sample" aria-hidden="true"><div><small>PRIVATE EINLADUNG</small><strong>Hallo, <em>Alex</em>!</strong><p></p><b>Jetzt antworten ↗</b></div></div>';
  const sample=picker.querySelector('.sample');
  for(const [id,[name]] of Object.entries(designs)) {
    const label=document.createElement('label');
    label.innerHTML='<input type="radio" name="theme" value="'+id+'"><span><i></i>'+name+'</span>';
    decorate(label.lastElementChild,id);
    picker.querySelector('.options').append(label);
  }
  eventForm.prepend(picker);
  function preview() {
    decorate(sample,eventForm.elements.theme.value);
    sample.querySelector('p').textContent=eventForm.elements.title.value.trim() || 'Deine Feier';
  }
  picker.addEventListener('change',preview);
  eventForm.elements.title.addEventListener('input',preview);
  function fillEventForm(event = {}) {
    for (const key of eventFields) eventForm.elements[key].value = event[key] || '';
    eventForm.elements.theme.value=event.theme || 'neon';
    preview();
    eventForm.elements.active.checked = !!event.active;
    eventForm.elements.websiteUrl.value = event.websiteUrl || '';
  }

  async function selectEvent(id) {
    notice.replaceChildren();
    const selection = ++eventSelection;
    eventId = id;
    const value = id === null ? '' : String(id);
    const inArchive = id !== null && Array.from(archiveSelect.options).some(option => option.value === value);
    eventSelect.value = inArchive ? '' : value;
    archiveSelect.value = inArchive ? value : '';
    eventArchive.open = inArchive;
    eventContents.hidden = true;
    adminStatus.textContent = '';
    adminStatus.style.color = '';
    eventStatus.textContent = '';
    $('generatedLink').replaceChildren();
    $('inviteeAdd').reset();
    $('inviteeRename').reset();
    inviteeAddStatus.textContent = '';
    $('eventPeople').hidden = id === null;
    $('eventFormTitle').textContent = id === null ? 'Neue Veranstaltung' : 'Veranstaltung bearbeiten';
    $('eventSave').textContent = id === null ? 'Veranstaltung anlegen' : 'Speichern';
    if (id === null) {
      fillEventForm();
      eventContents.hidden = false;
      eventForm.elements.title.focus();
      return;
    }

    adminStatus.textContent = 'Veranstaltung wird geladen …';
    try {
      const data = await eventRequest('/admin/data', id);
      if (selection !== eventSelection) return;
      renderPeople(data, id);
      fillEventForm(data.event);
      adminStatus.textContent = '';
      eventContents.hidden = false;
    } catch (err) {
      if (selection === eventSelection) showError(adminStatus, err);
    }
  }

  eventSelect.addEventListener('change', () => selectEvent(Number(eventSelect.value)));
  archiveSelect.addEventListener('change', () => selectEvent(Number(archiveSelect.value)));
  $('newEvent').addEventListener('click', () => selectEvent(null));

  function renderPeople(data, id) {
    $('responseCount').textContent = `Antworten (${data.rsvps.length})`;
    const rows = $('rsvpRows');
    rows.replaceChildren();
    for (const item of data.rsvps) {
      const row = document.createElement('tr');
      for (const value of [item.name, item.answer === 'yes' ? 'Zusage' : 'Absage', item.message || '—', item.updated_at]) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      }
      rows.append(row);
    }

    $('inviteeList').replaceChildren(...data.invitees.map(name => {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = name + ' ';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button ghost';
      button.textContent = 'Persönlichen Link erstellen';
      button.addEventListener('click', async () => {
        const selection = eventSelection;
        button.disabled = true;
        try {
          const result = await eventRequest('/admin/link', id, 'POST', {name});
          if (selection !== eventSelection) return;
          const href = invitationUrl(result.invite);
          const field = $('generatedLink');
          const link = document.createElement('a');
          link.href = href;
          link.textContent = href;
          field.replaceChildren(document.createTextNode(name + ': '), link);
          await navigator.clipboard?.writeText(href).catch(() => {});
        } catch (err) {
          if (selection === eventSelection) showError(adminStatus, err);
        } finally {
          button.disabled = false;
        }
      });
      item.append(label, button);
      if (data.canDeleteInvitees) {
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'button ghost';
        removeButton.textContent = 'Entfernen';
        removeButton.setAttribute('aria-label', name + ' entfernen');
        removeButton.addEventListener('click', async () => {
          if (!window.confirm(name + ' aus dieser Veranstaltung entfernen? Der Einladungslink wird ungültig und eine vorhandene Antwort wird gelöscht.')) return;
          const selection = eventSelection;
          removeButton.disabled = true;
          button.disabled = true;
          try {
            await eventRequest('/admin/invitees', id, 'DELETE', {name});
            if (selection !== eventSelection) return;
            $('generatedLink').replaceChildren();
            adminStatus.style.color = '';
            adminStatus.textContent = name + ' wurde entfernt.';
            try {
              await refreshPeople(id, selection);
            } catch {
              if (selection === eventSelection) {
                showError(adminStatus, new Error(name + ' wurde entfernt. Die Liste konnte gerade nicht aktualisiert werden.'));
              }
            }
          } catch (err) {
            if (selection === eventSelection) showError(adminStatus, err);
          } finally {
            removeButton.disabled = false;
            button.disabled = false;
          }
        });
        item.append(document.createTextNode(' '), removeButton);
      }
      return item;
    }));
    $('oldName').replaceChildren(new Option('Bitte auswählen', ''), ...data.invitees.map(name => new Option(name, name)));
  }

  async function refreshPeople(id, selection) {
    const data = await eventRequest('/admin/data', id);
    if (selection === eventSelection) renderPeople(data, id);
  }

  $('inviteeAdd').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const button = e.submitter || form.querySelector('button');
    const field = form.elements.inviteeName;
    const name = field.value.trim();
    const id = eventId, selection = eventSelection;
    if (!name) {
      showError(inviteeAddStatus, new Error('Bitte gib einen Namen ein.'));
      field.focus();
      return;
    }

    button.disabled = true;
    inviteeAddStatus.style.color = '';
    inviteeAddStatus.textContent = 'Name wird gespeichert …';
    try {
      await eventRequest('/admin/invitees', id, 'POST', {name});
      if (selection !== eventSelection) return;
      if (field.value.trim() === name) field.value = '';
      inviteeAddStatus.style.color = '#00e9ee';
      inviteeAddStatus.textContent = name + ' wurde hinzugefügt.';
      try {
        await refreshPeople(id, selection);
      } catch {
        if (selection === eventSelection) {
          showError(inviteeAddStatus, new Error(name + ' wurde gespeichert. Die Liste konnte gerade nicht aktualisiert werden.'));
        }
      }
    } catch (err) {
      if (selection === eventSelection) showError(inviteeAddStatus, err);
    } finally {
      button.disabled = false;
    }
  });

  $('inviteeRename').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const selection = eventSelection, id = eventId;
    const button = e.submitter || form.querySelector('button');
    button.disabled = true;
    try {
      await eventRequest('/admin/invitees', id, 'PUT', {oldName: $('oldName').value, newName: $('newName').value});
      if (selection !== eventSelection) return;
      form.reset();
      await refreshPeople(id, selection);
    } catch (err) {
      if (selection === eventSelection) showError(adminStatus, err);
    } finally {
      button.disabled = false;
    }
  });

  eventForm.addEventListener('submit', async e => {
    e.preventDefault();
    const id = eventId, selection = eventSelection;
    const event = Object.fromEntries(eventFields.map(key => [key, eventForm.elements[key].value.trim()]));
    if (!picker.hidden) event.theme=eventForm.elements.theme.value;
    event.active = eventForm.elements.active.checked;
    if (!eventWebsiteField.hidden) event.websiteUrl = eventForm.elements.websiteUrl.value.trim();
    $('eventSave').disabled = true;
    eventSelect.inert = true;
    archiveSelect.inert = true;
    $('newEvent').disabled = true;
    eventStatus.style.color = '';
    eventStatus.textContent = 'Veranstaltung wird gespeichert …';

    try {
      const result = id === null
        ? await request('/admin/events', 'POST', event, adminToken)
        : await eventRequest('/admin/event', id, 'PUT', event);
      if (selection !== eventSelection) return;
      // Keep the saved ID even if reloading the list fails, so a retry updates this event.
      eventId = id ?? result.id;
      const savedId = eventId;
      await loadEventList(savedId);
      if (selection !== eventSelection) return;
      await selectEvent(savedId);
      if (eventId !== savedId) return;
      eventStatus.style.color = '#00e9ee';
      eventStatus.textContent = id === null ? 'Veranstaltung angelegt.' : 'Veranstaltung gespeichert.';
      await refresh();
    } catch (err) {
      if (selection === eventSelection) showError(eventStatus, err);
    } finally {
      $('eventSave').disabled = false;
      eventSelect.inert = false;
      archiveSelect.inert = false;
      $('newEvent').disabled = false;
    }
  });

  function downloadCsv(filename, lines) {
    const csv = '\uFEFF' + lines.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    const href = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  function invitationUrl(invite) {
    const url = new URL(location.href);
    url.search = '';
    url.hash = 'invite=' + encodeURIComponent(invite);
    return url.href;
  }

  $('export').addEventListener('click', async () => {
    const id = eventId, selection = eventSelection;
    try {
      const data = await eventRequest('/admin/data', id);
      if (selection !== eventSelection) return;
      const lines = [['Name', 'Antwort', 'Nachricht', 'Zeit'], ...data.rsvps.map(item => [
        item.name, item.answer === 'yes' ? 'Zusage' : 'Absage', item.message || '', item.updated_at
      ])];
      downloadCsv('teilnehmerliste.csv', lines);
    } catch (err) {
      if (selection === eventSelection) showError(adminStatus, err);
    }
  });

  $('exportLinks').addEventListener('click', async () => {
    const button = $('exportLinks');
    const id = eventId, selection = eventSelection;
    button.disabled = true;
    try {
      const data = await eventRequest('/admin/data', id);
      if (!data.invitees.length) throw new Error('Bitte zuerst eingeladene Personen hinzufügen.');
      const lines = [['Name', 'Persönlicher Link']];
      for (const name of data.invitees) {
        const result = await eventRequest('/admin/link', id, 'POST', {name});
        lines.push([name, invitationUrl(result.invite)]);
      }
      downloadCsv('persoenliche-einladungslinks.csv', lines);
      if (selection === eventSelection) {
        adminStatus.textContent = lines.length - 1 + ' persönliche Links heruntergeladen. Die Datei bitte privat aufbewahren.';
      }
    } catch (err) {
      if (selection === eventSelection) showError(adminStatus, err);
    } finally {
      button.disabled = false;
    }
  });
  openInvitation();
  if(adminToken)loadAdmin().catch(err => {
    if (adminToken) showError(loginStatus, err);
  });
})();
