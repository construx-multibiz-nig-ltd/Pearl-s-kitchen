const IMG={
 amala:'https://commons.wikimedia.org/wiki/Special:FilePath/Amala_and_ewedu.jpg',
 egusi:'https://upload.wikimedia.org/wikipedia/commons/8/81/Pounded_Yam_and_Egusi_Soup.jpg',
 jollof:'assets/jollof.jpg',
 friedRice:'https://images.unsplash.com/photo-1604329756574-bda1f2cada6f?auto=format&fit=crop&w=1200&q=85',
 spaghetti:'https://images.unsplash.com/photo-1714383611462-f730359f9145?auto=format&fit=crop&w=1200&q=85',
 shawarma:'https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?auto=format&fit=crop&w=1200&q=85',
 burger:'https://images.unsplash.com/photo-1555658094-ca794654362c?auto=format&fit=crop&w=1200&q=85',
 beef:'assets/beef.jpg', chicken:'assets/chicken.jpg', plantain:'assets/plantain.jpg', coleslaw:'assets/coleslaw.jpg', macaroni:'assets/macaroni.jpg'
};
const dishes=[
{name:'Amala & Ewedu',cat:'local',price:4500,desc:'Soft, smooth amala served with traditional ewedu and flavourful stew. A beloved southwestern Nigerian favourite.',img:IMG.amala,suggested:true,credit:'Stephanie cheks / Wikimedia Commons, CC BY-SA 4.0'},
{name:'Pounded Yam & Egusi Soup',cat:'local',price:6500,desc:'Fresh pounded yam paired with rich egusi soup. A classic Nigerian comfort meal.',img:IMG.egusi,suggested:true,credit:'Justdifference / Wikimedia Commons, CC BY-SA 4.0'},
{name:'Nigerian Jollof Rice',cat:'local',price:null,desc:'A much-loved West African rice dish, cooked in a richly seasoned tomato and pepper sauce. Ask us for today’s price.',img:IMG.jollof,status:'Ask for price',credit:'Pearl’s Kitchen image reference'},
{name:'Nigerian Fried Rice',cat:'local',price:3500,desc:'Nigerian-style fried rice tossed with vegetables and aromatic seasoning.',img:IMG.friedRice,suggested:true,credit:'Femoree / Unsplash License'},
{name:'Spaghetti Bolognese',cat:'international',price:9000,desc:'Spaghetti served with a hearty tomato and minced-beef sauce, inspired by the Italian classic.',img:IMG.spaghetti,suggested:true,credit:'Unsplash contributor, Unsplash License'},
{name:'Chicken Shawarma Wrap',cat:'international',price:3500,desc:'A warm wrap filled with seasoned chicken, crisp vegetables and creamy sauce.',img:IMG.shawarma,suggested:true,credit:'Rodrigo Rodrigues / Unsplash License'},
{name:'Beef Burger with Fries',cat:'international',price:7500,desc:'A juicy beef patty layered in a soft bun with fresh toppings, served with fries.',img:IMG.burger,suggested:true,credit:'Louis Hansel / Unsplash License'},
{name:'Spaghetti',cat:'sides',price:1000,desc:'A simple, satisfying serving of spaghetti.',img:IMG.spaghetti},
{name:'Macaroni',cat:'sides',price:1000,desc:'Comforting macaroni, freshly prepared.',img:IMG.macaroni},
{name:'Plantain',cat:'sides',price:500,desc:'Golden fried plantain with naturally sweet edges.',img:IMG.plantain},
{name:'Coleslaw',cat:'sides',price:600,desc:'Cool, crunchy coleslaw with a creamy dressing.',img:IMG.coleslaw},
{name:'Beef',cat:'protein',price:1000,desc:'A portion of beef to accompany your meal.',img:IMG.beef},
{name:'Fried Chicken (small)',cat:'protein',price:1400,desc:'A small portion of crisp, savoury fried chicken.',img:IMG.chicken},
{name:'Grilled Chicken',cat:'protein',price:3000,desc:'Tender grilled chicken with a savoury finish.',img:IMG.chicken},
{name:'Roasted Chicken',cat:'protein',price:3000,desc:'Roasted chicken, seasoned for a satisfying bite.',img:IMG.chicken},
{name:'Coke',cat:'drinks',price:700,desc:'Chilled Coca-Cola.',img:IMG.coleslaw},
{name:'Fanta',cat:'drinks',price:700,desc:'Chilled Fanta.',img:IMG.plantain},
{name:'Sprite',cat:'drinks',price:700,desc:'Chilled Sprite.',img:IMG.macaroni}
];
const grid=document.getElementById('menuGrid');
if(grid){function render(cat='all'){grid.innerHTML=dishes.filter(d=>cat==='all'||d.cat===cat).map(d=>`<article class="dish"><div class="dish-photo"><img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/jollof.jpg'"></div><div class="dish-info"><div><h3>${d.name}</h3><p>${d.desc}</p></div><div class="price">${d.price===null?(d.status||'Ask us'):'₦'+d.price.toLocaleString('en-NG')}${d.suggested?'<span class="suggested">SUGGESTED PRICE · CONFIRM WITH RESTAURANT</span>':''}</div></div></article>`).join('')};render();document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.tab.active')?.classList.remove('active');b.classList.add('active');render(b.dataset.cat)}));}
document.querySelector('.hamb')?.addEventListener('click',()=>document.getElementById('nav')?.classList.toggle('open'));
const dateInput=document.querySelector('input[name="date"]');if(dateInput)dateInput.min=new Date().toISOString().slice(0,10);
const booking=document.getElementById('bookingForm');if(booking)booking.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const code='PK-'+new Date().toISOString().slice(2,10).replaceAll('-','')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();const msg=`Hello Pearl's Kitchen, I'd like to request a table reservation.%0AReservation code: ${code}%0AName: ${encodeURIComponent(f.get('name'))}%0APhone: ${encodeURIComponent(f.get('phone'))}%0AGuests: ${encodeURIComponent(f.get('guests'))}%0ADate: ${f.get('date')}%0ATime: ${f.get('time')}%0ANotes: ${encodeURIComponent(f.get('notes')||'None')}`;document.getElementById('bookingResult').innerHTML=`Your request code: <strong>${code}</strong><br>Opening WhatsApp so the team can confirm your table.`;window.open('https://wa.me/2349034908523?text='+msg,'_blank')});
