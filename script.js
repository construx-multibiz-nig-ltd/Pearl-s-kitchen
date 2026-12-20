const dishes=[
{name:'Spaghetti',cat:'local',price:1000,desc:'A comforting serving of spaghetti.',img:'spaghetti.jpg'},
{name:'Macaroni',cat:'local',price:1000,desc:'Macaroni, simply satisfying.',img:'macaroni.jpg'},
{name:'Jollof Rice',cat:'local',price:null,desc:'Smoky party-style rice. Availability to be confirmed.',img:'jollof.jpg',status:'Availability to confirm'},
{name:'Fried Rice',cat:'local',price:3500,desc:'Fried rice with chicken. Suggested price.',img:'jollof.jpg',suggested:true},
{name:'Amala, Gbegiri & Ewedu',cat:'local',price:4500,desc:'A proper Ibadan classic with assorted stew. Suggested price.',img:'beef.jpg',suggested:true},
{name:'Pounded Yam & Egusi',cat:'local',price:6500,desc:'Rich egusi soup with your choice of protein. Suggested price.',img:'beef.jpg',suggested:true},
{name:'Efo Riro & Eba',cat:'local',price:5500,desc:'Leafy, peppery vegetable soup. Suggested price.',img:'beef.jpg',suggested:true},
{name:'Pepper Soup',cat:'local',price:5000,desc:'A warming Nigerian pepper soup. Suggested price.',img:'beef.jpg',suggested:true},
{name:'Plantain',cat:'sides',price:500,desc:'Golden fried plantain.',img:'plantain.jpg'},
{name:'Coleslaw',cat:'sides',price:600,desc:'Fresh creamy coleslaw.',img:'coleslaw.jpg'},
{name:'Beef',cat:'protein',price:1000,desc:'Beef portion.',img:'beef.jpg'},
{name:'Fried Chicken (small)',cat:'protein',price:1400,desc:'Small portion of fried chicken.',img:'chicken.jpg'},
{name:'Grilled Chicken',cat:'protein',price:3000,desc:'Grilled chicken portion.',img:'chicken.jpg'},
{name:'Roasted Chicken',cat:'protein',price:3000,desc:'Roasted chicken portion.',img:'chicken.jpg'},
{name:'Peppered Chicken',cat:'protein',price:4500,desc:'Peppered chicken. Suggested price.',img:'chicken.jpg',suggested:true},
{name:'Chicken Alfredo Pasta',cat:'international',price:8500,desc:'Creamy pasta with chicken. Suggested price.',img:'spaghetti.jpg',suggested:true},
{name:'Spaghetti Bolognese',cat:'international',price:9000,desc:'Italian-inspired beef tomato pasta. Suggested price.',img:'spaghetti.jpg',suggested:true},
{name:'Chicken Shawarma',cat:'international',price:3500,desc:'Chicken wrap with vegetables and sauce. Suggested price.',img:'chicken.jpg',suggested:true},
{name:'Beef Burger & Fries',cat:'international',price:7500,desc:'Burger served with fries. Suggested price.',img:'plantain.jpg',suggested:true},
{name:'Coke',cat:'drinks',price:700,desc:'Chilled soft drink.',img:'coleslaw.jpg'},
{name:'Fanta',cat:'drinks',price:700,desc:'Chilled soft drink.',img:'plantain.jpg'},
{name:'Sprite',cat:'drinks',price:700,desc:'Chilled soft drink.',img:'coleslaw.jpg'}
];
const foodPhotos={jollof:'https://images.unsplash.com/photo-1638436684761-7e59f8a9072f?auto=format&fit=crop&w=1000&q=85',chicken:'https://images.unsplash.com/photo-1696950171603-f14dc3147c3f?auto=format&fit=crop&w=1000&q=85',spaghetti:'https://images.unsplash.com/photo-1728078466053-e91f37568ffb?auto=format&fit=crop&w=1000&q=85',plantain:'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1000&q=85',beef:'https://images.unsplash.com/photo-1696950171603-f14dc3147c3f?auto=format&fit=crop&w=1000&q=85',coleslaw:'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1000&q=85',macaroni:'https://images.unsplash.com/photo-1728078466053-e91f37568ffb?auto=format&fit=crop&w=1000&q=85'};
const grid=document.getElementById('menuGrid');function render(cat='all'){grid.innerHTML=dishes.filter(d=>cat==='all'||d.cat===cat).map(d=>`<article class="dish"><div class="dish-photo"><img src="${foodPhotos[d.img.replace('.jpg','')]||'assets/'+d.img}" alt="${d.name}" loading="lazy"></div><div class="dish-info"><div><h3>${d.name}</h3><p>${d.desc}</p></div><div class="price">${d.price===null?(d.status||'Ask us'):'₦'+d.price.toLocaleString('en-NG')}${d.suggested?'<span class="suggested">SUGGESTED PRICE</span>':''}</div></div></article>`).join('')}
render();document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.tab.active').classList.remove('active');b.classList.add('active');render(b.dataset.cat)}));document.querySelector('.hamb').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
const dateInput=document.querySelector('input[name="date"]');dateInput.min=new Date().toISOString().slice(0,10);
document.getElementById('bookingForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const code='PK-'+new Date().toISOString().slice(2,10).replaceAll('-','')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();const msg=`Hello Pearl's Kitchen, I'd like to request a table reservation.%0AReservation code: ${code}%0AName: ${encodeURIComponent(f.get('name'))}%0APhone: ${encodeURIComponent(f.get('phone'))}%0AGuests: ${encodeURIComponent(f.get('guests'))}%0ADate: ${f.get('date')}%0ATime: ${f.get('time')}%0ANotes: ${encodeURIComponent(f.get('notes')||'None')}`;document.getElementById('bookingResult').innerHTML=`Your request code: <strong>${code}</strong><br>Opening WhatsApp so the team can confirm your table.`;window.open('https://wa.me/2349034908523?text='+msg,'_blank')});
