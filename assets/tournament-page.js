const tournamentData={
  'thanksgiving-point':{name:'Thanksgiving Point',date:'May 18, 2027',weekday:'Tuesday',location:'Lehi, Utah',address:'3300 W Club House Dr, Lehi, UT 84043',map:'https://www.google.com/maps/search/?api=1&query=Thanksgiving+Point+Golf+Club+3300+W+Club+House+Dr+Lehi+UT+84043',calendar:'https://www.google.com/calendar/event?eid=M2E2OW1zNmkwNWZtbnI3aGRvdmZzNDhqY3IgaGFsZXlAamV3a2VzZGVzaWduLmNvbQ&ctz=America/Denver',platinum:'FqgN6VvM9',gold:'QSVQQDRjt4RxF'},
  'soldier-hollow':{name:'Soldier Hollow',date:'July 21, 2027',weekday:'Wednesday',location:'Midway, Utah',address:'1370 West Soldier Hollow Ln, Midway, UT 84049',map:'https://www.google.com/maps/search/?api=1&query=Soldier+Hollow+Golf+Course+1370+West+Soldier+Hollow+Ln+Midway+UT+84049',calendar:'https://www.google.com/calendar/event?eid=NWg4M3BpbTQ5ZTd1NTdhZmg0Y3NucWQ5NnEgaGFsZXlAamV3a2VzZGVzaWduLmNvbQ&ctz=America/Denver',platinum:'VtWJFtFS',gold:'XgshZrxZHchnQcJx'},
  'wasatch-mountain':{name:'Wasatch Mountain',date:'August 11, 2027',weekday:'Wednesday',location:'Midway, Utah',address:'975 Golf Course Dr, Midway, UT 84049',map:'https://www.google.com/maps/search/?api=1&query=Wasatch+Mountain+Golf+Course+975+Golf+Course+Dr+Midway+UT+84049',calendar:'https://www.google.com/calendar/event?eid=Mm4waGhjYTY3YmRxaHE2MmxxNHJjNGdiMTUgaGFsZXlAamV3a2VzZGVzaWduLmNvbQ&ctz=America/Denver',platinum:'ZyZ7vGHqFr',gold:'f6rxbTcTbX'},
  'cedar-hills':{name:'Cedar Hills',date:'August 31, 2027',weekday:'Tuesday',location:'Cedar Hills, Utah',address:'10640 N Clubhouse Dr, Cedar Hills, UT 84062',map:'https://www.google.com/maps/search/?api=1&query=Cedar+Hills+Golf+Club+10640+N+Clubhouse+Dr+Cedar+Hills+UT+84062',calendar:'https://www.google.com/calendar/event?eid=MTFwZmVzM285b2g4YmNybDVoa2JqZmR1czEgaGFsZXlAamV3a2VzZGVzaWduLmNvbQ&ctz=America/Denver',platinum:'xpQkVHZNHhSX',gold:'xD9TRg7qP'}
};
const slug=document.body.dataset.tournament;const data=tournamentData[slug];
if(data){
  document.title=`${data.name} | 2027 Builder Invitationals`;
  const heroEyebrow=document.querySelector('.hero .eyebrow');if(heroEyebrow)heroEyebrow.textContent='2027 BUILDER INVITATIONALS';
  document.querySelectorAll('[data-field="name"]').forEach(el=>el.textContent=data.name);
  document.querySelectorAll('[data-field="date"]').forEach(el=>el.textContent=data.date);
  document.querySelectorAll('[data-field="weekday"]').forEach(el=>el.textContent=data.weekday);
  document.querySelectorAll('.hero-meta [data-field="location"]').forEach(el=>el.textContent=data.address||data.location);
  document.querySelectorAll('.facts [data-field="location"]').forEach(el=>el.textContent=data.location);
  document.querySelectorAll('[data-field="address"]').forEach(el=>el.textContent=data.address||data.location);
  const mapButton=document.querySelector('.hero-actions .secondary');if(mapButton){mapButton.textContent='Open Google Maps';mapButton.href=data.map;mapButton.target='_blank';mapButton.rel='noopener';}
  document.querySelectorAll('[data-field="calendar"]').forEach(el=>{el.href=data.calendar;el.removeAttribute('download');el.target='_blank';el.rel='noopener'});
  document.querySelectorAll('[data-level="platinum"]').forEach(el=>el.href=`https://44907365.hs-sites.com/hs/payments/${data.platinum}?referrer=PAYMENT_LINK`);
  document.querySelectorAll('[data-level="gold"]').forEach(el=>el.href=`https://44907365.hs-sites.com/hs/payments/${data.gold}?referrer=PAYMENT_LINK`);
  document.querySelectorAll('[data-level="platinum"]').forEach(el=>el.textContent='Sponsor Platinum');
  document.querySelectorAll('[data-level="gold"]').forEach(el=>el.textContent='Sponsor Gold');
  document.querySelectorAll('[data-tournament-name]').forEach(el=>el.textContent=data.name);
  const scheduleNote=document.querySelector('.schedule .section-head>p');if(scheduleNote)scheduleNote.textContent='Hole assignments and final tournament details will be emailed one week before the tournament.';
  const scheduleGrid=document.querySelector('.schedule-grid');if(scheduleGrid)scheduleGrid.innerHTML=`<article class="schedule-card"><p class="eyebrow">6:30 AM</p><h3>Sponsor setup</h3><p>Arrive early to set up your hole before builders arrive. Jewkes Design team members will help transport you to your assigned hole.</p></article><article class="schedule-card"><p class="eyebrow">7:30 AM</p><h3>Builder breakfast &amp; check-in</h3><p>Builders arrive for breakfast, check-in, and a quick welcome before the round.</p></article><article class="schedule-card"><p class="eyebrow">8:00 AM</p><h3>Shotgun start</h3><p>Builders head to their assigned foursomes and the tournament begins.</p></article><article class="schedule-card"><p class="eyebrow">1:00–2:00 PM</p><h3>Lunch &amp; sponsor pickup</h3><p>Lunch begins as the pace of play allows. Our team will collect sponsors and booth equipment before lunch.</p></article>`;
  const faqHeading=document.querySelector('.faq .section-head h2');if(faqHeading)faqHeading.textContent='What to expect.';
  const faqIntro=document.querySelector('.faq .section-head>p');if(faqIntro)faqIntro.textContent='Review the essentials before joining us on the course.';
}
const launchAt=new Date('2027-01-20T10:00:00-07:00').getTime();document.querySelectorAll('[data-launch]').forEach(button=>{const activate=()=>{if(Date.now()>=launchAt){button.classList.remove('is-disabled');button.removeAttribute('aria-disabled');button.removeAttribute('tabindex')}};activate();if(Date.now()<launchAt){button.addEventListener('click',event=>{if(Date.now()<launchAt)event.preventDefault();else activate()});const timer=window.setInterval(()=>{activate();if(Date.now()>=launchAt)window.clearInterval(timer)},1000)}});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');if(menu&&nav){menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}

const siteHeader=document.querySelector('header');if(siteHeader){const updateHeader=()=>siteHeader.classList.toggle('is-scrolled',window.scrollY>24);updateHeader();window.addEventListener('scroll',updateHeader,{passive:true})}
