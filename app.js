const services={ 'Personal Consultation':['Life Consultation','Career Consultation','Relationship Consultation'],'Name & Numerology':['Personal Name Correction','Baby Name Allotment','Company Name Correction','New Company Name'],'Matchmaking':['Marriage Compatibility','Relationship Compatibility'],'Vastu Consultation':['Residential Vastu','Commercial Vastu','Online Consultation','Offline Consultation / Site Visit'],'Healing & Energy':['Aura Cleansing','Healing Session','Energy Balancing']};
const $=id=>document.getElementById(id),cat=$('category'),sub=$('service'),extra=$('extra');
const symbols = ['✧', '◎', '◇', '⌂', '☼'];
Object.entries(services).forEach(([name, items], index) => {
  cat.add(new Option(name, name));
  const card = document.createElement('article');
  card.className = 'service-card';
  card.innerHTML = `
    <span class="symbol" aria-hidden="true">${symbols[index]}</span>
    <h3>${name}</h3>
    <ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>
    <button type="button">Request consultation ↗</button>`;

  card.querySelector('button').addEventListener('click', () => {
    cat.value = name;
    update();
    if (location.hash === '#consultation') {
      $('consultation').scrollIntoView();
    } else {
      location.hash = 'consultation';
    }
    sub.focus({ preventScroll: true });
  });
  $('cards').append(card);
});
function field(label,type='text',required=true){const l=document.createElement('label');l.textContent=label;const input=document.createElement('input');input.type=type;input.name=label;input.required=required;if(type==='file')input.accept='.pdf,.png,.jpg,.jpeg';l.append(input);extra.append(l)}
function birth(prefix){field(prefix+' date of birth','date');field(prefix+' time of birth','time');field(prefix+' place of birth')}
function choice(label,values){const l=document.createElement('label');l.textContent=label;const s=document.createElement('select');s.name=label;s.required=true;s.add(new Option('Choose',''));values.forEach(v=>s.add(new Option(v,v)));l.append(s);extra.append(l)}
function update(){sub.replaceChildren(new Option('Choose service',''));(services[cat.value]||[]).forEach(x=>sub.add(new Option(x,x)));sub.disabled=!cat.value;render()}
function render(){extra.replaceChildren();const s=sub.value;if(!s)return;if(cat.value==='Personal Consultation'){birth('Your')}else if(s==='Personal Name Correction'){field('Current name');birth('Your');field('Suggested name (optional)','text',false)}else if(s==='Baby Name Allotment'){choice('Baby’s gender',['Female','Male','Other / prefer to discuss']);birth('Baby');field('Parent name');field('Suggested names (optional)','text',false)}else if(cat.value==='Name & Numerology'){if(s==='Company Name Correction')field('Existing company name');field('Business category');field('Owner / founder name');birth('Founder');if(s==='New Company Name')field('Preferred initials (optional)','text',false)}else if(cat.value==='Matchmaking'){for(const p of ['First individual','Second individual']){field(p+' name');birth(p)}}else if(cat.value==='Vastu Consultation'){if(s==='Commercial Vastu')field('Owner / business details');if(s.includes('Consultation')&&!s.includes('Vastu'))choice('Property type',['Residential','Commercial']);field('Property address');field('Property size (optional)','text',false);field('Facing direction (optional)','text',false);field('Floor plan','file');choice('Consultation preference',s==='Online Consultation'?['Online']:s.startsWith('Offline')?['Offline / site visit']:['Online','Offline / site visit'])}else{field('City');field('Date of birth (if relevant)','date',false)}}
cat.addEventListener('change',update);sub.addEventListener('change',render);$('date').min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);$('request').addEventListener('submit',e=>{e.preventDefault();$('status').textContent='Your form is complete. Preview only: no request or file has been sent. Please do not enter real personal information until live submission is enabled.'});$('menu').onclick=()=>{const open=$('links').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))};$('links').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});$('year').textContent=new Date().getFullYear();

document.querySelectorAll('[data-legal-dialog]').forEach(trigger => {
  const dialog = $(trigger.dataset.legalDialog);
  trigger.addEventListener('click', () => dialog.showModal());
});

document.querySelectorAll('.legal-dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
