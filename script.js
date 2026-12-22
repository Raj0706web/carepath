const courses = [
  {name:'B.Sc Nursing', short:'BSc Nursing', icon:'✚', desc:'Build the knowledge and skills to provide professional nursing care.', fee:500000},
  {name:'GNM', short:'GNM', icon:'♡', desc:'A general nursing pathway focused on caring for people and communities.', fee:350000},
  {name:'ANM', short:'ANM', icon:'✿', desc:'Learn the essentials of maternal, child and community healthcare.', fee:120000},
  {name:'B.Pharm', short:'B Pharma', icon:'⚕', desc:'Explore medicines, pharmaceutical science and patient wellbeing.'},
  {name:'D.Pharm', short:'D Pharma', icon:'◉', desc:'Start learning about pharmacy practice and safe use of medicines.'},
  {name:'Post B.Sc Nursing', short:'Post BSc', icon:'↗', desc:'Continue your nursing education after completing a B.Sc Nursing degree.'},
  {name:'BPT', short:'BPT', icon:'↟', desc:'Study movement, rehabilitation and physiotherapy care.'}
];
const colleges = [
  {name:'Arogyam Hospital And College Of Nursing', district:'Garhwa', course:'B.Sc Nursing'},
  {name:'Arogyam Nursing College', district:'Garhwa', course:'B.Sc Nursing'},
  {name:'Amrita College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Aram Institute', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Babu Lal Badamiya Devi Institute Of Health', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Bethel College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Buddha Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'City Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Divine Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Florence College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Gyanodaya College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Hill View College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Ideal Academy Of Nursing Education', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Jaslok Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Jharkhand Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Karyanand Tiwary College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Madhuri Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Mahadevi Birla Institute Of Nursing And Clinical Technology', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Manrakhan Mahto Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Meenakshi Institute Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Meera College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Metas Adventist College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Ranchi College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Sai Nath Nursing College', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Santosh College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Satish Kumar Sinha Memorial College Of Nursing', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'School Of Nursing, Usha Martin University', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Sharda Global Institute Of Medical Sciences', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Shatrughan Prasad Singh Institute Of Nursing And Paramedical', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Shine-Abdur Razzaque Ansari Institute Of Health Education', district:'Ranchi', course:'B.Sc Nursing'},
  {name:'Shree Sai Nursing Training College', district:'Ranchi', course:'B.Sc Nursing'}
];
// Ranchi listings checked against official institution / council sources.
const verifiedRanchiColleges = [
  {name:'Usha Martin University',district:'Ranchi',course:'B.Pharm'},
  {name:'Sarala Birla University',district:'Ranchi',course:'B.Pharm'},
  {name:'Dr. APJ Abdul Kalam College Of Pharmacy',district:'Ranchi',course:'B.Pharm'},
  {name:'Usha Martin University',district:'Ranchi',course:'D.Pharm'},
  {name:'Jharkhand Rai University',district:'Ranchi',course:'D.Pharm'},
  {name:'Sarala Birla University',district:'Ranchi',course:'D.Pharm'},
  {name:'Government Pharmacy Institute, Bariatu',district:'Ranchi',course:'D.Pharm'},
  {name:'Ranchi College Of Technology & Research Centre',district:'Ranchi',course:'D.Pharm'},
  {name:'Vidyapati College Of Health & Professional Education',district:'Ranchi',course:'D.Pharm'},
  {name:'Usha Martin University',district:'Ranchi',course:'BPT'},
  {name:'Jharkhand Rai University',district:'Ranchi',course:'BPT'},
  {name:'Florence College Of Nursing',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'Metas Adventist College Of Nursing',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'RIMS College Of Nursing',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'Sunrise College Of Nursing',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'Shine Abdur Razzaque Ansari Institute Of Health Education And Research Centre',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'Tribal College Of Nursing',district:'Ranchi',course:'Post B.Sc Nursing'},
  {name:'Amrita College Of Nursing',district:'Ranchi',course:'GNM'},
  {name:'City College Of Nursing',district:'Ranchi',course:'GNM'},
  {name:'Florence School Of Nursing',district:'Ranchi',course:'GNM'},
  {name:'Sai Nath Nursing College',district:'Ranchi',course:'GNM'},
  {name:'St. Barnabas College Of Nursing',district:'Ranchi',course:'GNM'},
  {name:'School Of Nursing, Usha Martin University',district:'Ranchi',course:'GNM'},
  {name:'Mahadevi Birla Institute Of Nursing And Clinical Technology',district:'Ranchi',course:'GNM'},
  {name:'RIMS G.N.M. Training School',district:'Ranchi',course:'GNM'},
  {name:'Amrita College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Aram Institute',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Bethel College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'City Nursing College',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Florence College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Hill View College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Ideal Academy Of Nursing Education',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Maa Kalawati Institute Of Health Education And Research Centre',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Metas Adventist College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'RIMS College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Sai Nath Nursing College',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Santosh College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Shree Sai Nursing Training College',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Usha Martin University School Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Shine Abdur Razzaque Ansari Institute Of Health Education And Research Centre',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Tribal College Of Nursing',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Vaisma Institute Of Health Education Professional Studies And Research Centre',district:'Ranchi',course:'B.Sc Nursing'},
  {name:'Amrita College Of Nursing',district:'Ranchi',course:'ANM'},
  {name:'Agastya A.N.M.T. School',district:'Ranchi',course:'ANM'},
  {name:'Amar Jyoti A.N.M.T. School Of Nursing',district:'Ranchi',course:'ANM'},
  {name:'Akshat College Of Health Education',district:'Ranchi',course:'ANM'},
  {name:'Maa Kalawati Institute Of Health Education And Research Centre',district:'Ranchi',course:'ANM'},
  {name:'Sai Nath Nursing College',district:'Ranchi',course:'ANM'},
  {name:'Metas Adventist College Of Nursing',district:'Ranchi',course:'ANM'},
];
const formatFee = amount => `₹${(amount / 100000).toLocaleString('en-IN',{maximumFractionDigits:1})} lakh`;
document.querySelector('#courseGrid').innerHTML = courses.map((course,index)=>`<article class="course-card"><div class="course-top"><span>COURSE 0${index+1}</span><span class="course-icon">${course.icon}</span></div><h3>${course.name}</h3><p>${course.desc}</p>${course.fee?`<div class="course-fee">Indicative fee <b>${formatFee(course.fee)}</b></div>`:''}</article>`).join('');
const courseFilter=document.querySelector('#courseFilter');
let currentPage=1;
const pageSize=8;
courses.forEach(course=>{const option=document.createElement('option');option.value=course.name;option.textContent=course.name;courseFilter.append(option)});
const normalizeCourse=value=>value.toLowerCase().replace(/[^a-z0-9]/g,'').replace('bscnursing','bscnursing').replace('bpharm','bpharm').replace('dpharm','dpharm');
function renderColleges(){const query=document.querySelector('#collegeSearch').value.trim().toLocaleLowerCase();const selected=courseFilter.value;const allColleges=[...colleges,...verifiedRanchiColleges];const results=allColleges.filter(college=>(selected==='all'||normalizeCourse(college.course)===normalizeCourse(selected))&&`${college.name} ${college.district} ${college.course}`.toLocaleLowerCase().includes(query));const pages=Math.ceil(results.length/pageSize);currentPage=Math.max(1,Math.min(currentPage,pages||1));const shown=results.slice((currentPage-1)*pageSize,currentPage*pageSize);document.querySelector('#resultCount').textContent=results.length?`${(currentPage-1)*pageSize+1}–${Math.min(currentPage*pageSize,results.length)} of ${results.length} colleges`:'0 colleges';document.querySelector('#collegeList').innerHTML=shown.length?shown.map(college=>`<article class="college-card"><div><div class="college-name">${college.name}</div><div class="college-meta">${college.district}, Jharkhand</div></div><span class="college-course">${college.course}</span></article>`).join(''):'<div class="no-results">No colleges match your search. Try another name or district.</div>';const pagination=document.querySelector('#pagination');pagination.innerHTML=pages>1?`<button type="button" class="page-button" data-page="${currentPage-1}" ${currentPage===1?'disabled':''} aria-label="Previous page">← <span>Previous</span></button><span class="page-indicator">Page <b>${currentPage}</b> of ${pages}</span><button type="button" class="page-button" data-page="${currentPage+1}" ${currentPage===pages?'disabled':''} aria-label="Next page"><span>Next</span> →</button>`:'';pagination.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>{currentPage=Number(button.dataset.page);renderColleges();document.querySelector('#collegeList').scrollIntoView({behavior:'smooth',block:'start'})}))}
document.querySelector('#collegeSearch').addEventListener('input',()=>{currentPage=1;renderColleges()});courseFilter.addEventListener('change',()=>{currentPage=1;renderColleges()});renderColleges();
const menuButton=document.querySelector('.menu-toggle');menuButton.addEventListener('click',()=>{const open=document.querySelector('.nav-links').classList.toggle('open');menuButton.setAttribute('aria-expanded',open)});document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
// Contact details shown on the page; phone remains ready for your number.
const contactEmail='prestiagrmedicoits@gmail.com';
const contactPhone='';
const contactLink=document.querySelector('#contactLink');
contactLink.href=`mailto:${contactEmail}?subject=Course%20and%20college%20enquiry`;
if(contactPhone){const phoneValue=document.querySelector('.phone-value');phoneValue.textContent=contactPhone;phoneValue.closest('.contact-phone-placeholder').outerHTML=`<a href="tel:${contactPhone}"><span class="contact-detail-icon">☎</span><span><small>CALL OR WHATSAPP</small>${contactPhone}</span></a>`;}
