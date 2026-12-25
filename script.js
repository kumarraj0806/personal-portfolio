const menu=document.querySelector('.menu-toggle');
const drawer=document.getElementById('nav-drawer');
const nav=document.getElementById('navigation');
const drawerClose=drawer.querySelector('.drawer-close');
let closing=false;
let closeTimer;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function openMenu(){
 if(drawer.open)return;
 closing=false;
 drawer.classList.remove('closing');
 drawer.showModal();
 document.body.classList.add('menu-open');
 menu.setAttribute('aria-expanded','true');
 menu.setAttribute('aria-label','Close navigation');
 drawerClose.focus();
}
function finishClose(){
 clearTimeout(closeTimer);
 if(drawer.open)drawer.close();
}
function closeMenu(immediate=false){
 if(!drawer.open)return;
 if(immediate||reducedMotion.matches){finishClose();return}
 if(closing)return;
 closing=true;
 drawer.classList.add('closing');
 closeTimer=setTimeout(finishClose,220);
}
menu.addEventListener('click',()=>{if(drawer.open)closeMenu();else openMenu()});
drawerClose.addEventListener('click',()=>closeMenu());
drawer.addEventListener('cancel',event=>{event.preventDefault();closeMenu()});
drawer.addEventListener('click',event=>{
 if(event.target!==drawer)return;
 const bounds=drawer.getBoundingClientRect();
 if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeMenu();
});
drawer.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>closeMenu(true)));
drawer.addEventListener('close',()=>{
 clearTimeout(closeTimer);
 closing=false;
 drawer.classList.remove('closing');
 document.body.classList.remove('menu-open');
 menu.setAttribute('aria-expanded','false');
 menu.setAttribute('aria-label','Open navigation');
 menu.focus({preventScroll:true});
});
const projectData={
 image:{category:'Machine Learning · Academic Project',title:'Fake Image Detection System',summary:'Worked on a machine-learning-based system to analyze digital images and classify them as real or manipulated, with a confidence indication for the prediction.',points:['Analyze digital images using image processing and machine learning.','Classify input images as real or manipulated.','Provide a confidence indication for the prediction.'],tags:['Machine Learning','Image Processing','Python']},
 border:{category:'AI / ML · Internal College SIH',title:'Smart Border Surveillance System',summary:'Worked on a smart surveillance project focused on monitoring border areas and identifying suspicious activities. The project concept explored AI/ML, computer vision, IoT sensors, drones, thermal cameras and real-time communication.',points:['Explore AI and computer vision for monitoring border areas and detecting suspicious activities.','Consider IoT sensors, drones and thermal cameras within the proposed concept.','Explore real-time communication for the monitoring system.'],tags:['AI / ML','Computer Vision','IoT','Drones','Thermal Cameras']},
 records:{category:'Data Structures · Academic Project',title:'Student Record Management Using Singly Linked List',summary:'Implemented student record operations using data structures and a singly linked list, including adding, searching, deleting and displaying student details.',points:['Add and display student details.','Search and delete existing records.','Store records using a singly linked list.'],tags:['C','Data Structures','Singly Linked List']}
};
const dialog=document.getElementById('project-dialog');let opener=null;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const data=projectData[button.dataset.project];if(!data)return;opener=button;document.getElementById('detail-category').textContent=data.category;document.getElementById('detail-title').textContent=data.title;document.getElementById('detail-summary').textContent=data.summary;const list=document.getElementById('detail-list');list.replaceChildren(...data.points.map(p=>{const li=document.createElement('li');li.textContent=p;return li}));document.getElementById('detail-tags').replaceChildren(...data.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));dialog.showModal()}));
dialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>dialog.close()));dialog.addEventListener('close',()=>opener?.focus());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelector('.copy').addEventListener('click',async()=>{const message=document.querySelector('.copy-message');try{await navigator.clipboard.writeText('kraj7371249@gmail.com');message.textContent='Email address copied.'}catch{message.textContent='Select the email address and copy it manually.'}});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{const current=link.hash==='#'+entry.target.id;link.classList.toggle('active',current);if(current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}})},{rootMargin:'-12% 0px -75% 0px'});document.querySelectorAll('main>section').forEach(section=>observer.observe(section))}
