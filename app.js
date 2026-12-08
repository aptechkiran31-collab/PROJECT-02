const items=[
{name:"Chocolate Dream Cake",type:"cakes",price:"$36",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",description:"Rich chocolate layers finished with silky ganache.",ingredients:"Butter, cocoa, cream, flour, eggs, vanilla"},
{name:"Berry Cream Cake",type:"cakes",price:"$32",image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=85",description:"Vanilla sponge, fresh cream, and seasonal berries.",ingredients:"Vanilla, cream, strawberries, blueberries, butter"},
{name:"Butter Croissant",type:"pastries",price:"$4.50",image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",description:"Flaky golden layers baked fresh each morning.",ingredients:"Flour, real butter, milk, yeast, sugar, salt"},
{name:"Cinnamon Danish",type:"pastries",price:"$5",image:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=85",description:"Soft pastry swirl filled with cinnamon sugar.",ingredients:"Flour, butter, cinnamon, brown sugar, cream"},
{name:"Chocolate Chunk Cookie",type:"cookies",price:"$3.25",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",description:"Crisp edges, soft middle, and generous chocolate.",ingredients:"Butter, chocolate, flour, brown sugar, eggs"},
{name:"Almond Biscotti",type:"cookies",price:"$3",image:"https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=85",description:"Twice-baked almond biscotti with a satisfying crunch.",ingredients:"Almonds, flour, eggs, sugar, butter"},
{name:"Apple Crumble Pie",type:"pies",price:"$28",image:"https://images.unsplash.com/photo-1568571780765-9276ac8b75a7?auto=format&fit=crop&w=700&q=85",description:"Warm spiced apples under a buttery golden crumble.",ingredients:"Apples, cinnamon, butter, oats, flour"},
{name:"Classic Café Latte",type:"drinks",price:"$5.50",image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=85",description:"Silky espresso and steamed milk topped with foam.",ingredients:"Espresso, whole milk"}];
const offerItems=[
["Morning Pastry Pair","Any pastry + coffee from $7","https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"],
["Cake of the Week","Save 15% on berry cream cake","https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=85"],
["Family Cookie Box","12 cookies for $25","https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85"]];
function showProducts(filter="all"){
const found=filter==="all"?items:items.filter(i=>i.type===filter);
document.querySelector("#products").innerHTML=found.map(i=>`<article class="product" tabindex="0" data-index="${items.indexOf(i)}"><img src="${i.image}" alt="${i.name}" loading="lazy"><div><h3>${i.name}</h3><p>${i.description}</p><div class="product-actions"><span class="price">${i.price}</span><button class="add-cart" type="button" data-index="${items.indexOf(i)}">Add to cart</button></div></div></article>`).join("");
}
showProducts();
document.querySelectorAll(".filters button").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".filters .selected")?.classList.remove("selected");button.classList.add("selected");showProducts(button.dataset.filter)}));
const cartModal=document.querySelector("#cartModal");
const money=value=>new Intl.NumberFormat(undefined,{style:"currency",currency:"USD"}).format(value);
const priceValue=item=>Number(item.price.replace(/[^0-9.]/g,""));
const storedCart=JSON.parse(localStorage.getItem("bb-cart")||"{}");
const cart=Object.fromEntries(Object.entries(storedCart).filter(([index,quantity])=>items[Number(index)]&&Number.isInteger(Number(quantity))&&Number(quantity)>0).map(([index,quantity])=>[index,Math.min(Number(quantity),99)]));
function renderCart(){
const entries=Object.entries(cart).filter(([index,quantity])=>items[Number(index)]&&quantity>0);
const count=entries.reduce((sum,[,quantity])=>sum+quantity,0);
const total=entries.reduce((sum,[index,quantity])=>sum+priceValue(items[Number(index)])*quantity,0);
document.querySelector("#cartCount").textContent=String(count);
document.querySelector("#cartTotal").textContent=money(total);
document.querySelector("#cartItems").innerHTML=entries.length?entries.map(([index,quantity])=>{const item=items[Number(index)];return `<article class="cart-row"><div><h3>${item.name}</h3><small>${money(priceValue(item))} each</small></div><div class="quantity-controls"><button type="button" data-action="decrease" data-index="${index}" aria-label="Remove one ${item.name}">−</button><span>${quantity}</span><button type="button" data-action="increase" data-index="${index}" aria-label="Add one ${item.name}">+</button></div><button class="remove-item" type="button" data-action="remove" data-index="${index}">Remove</button></article>`}).join(""):`<p class="cart-empty">Your cart is empty. Add a fresh-baked favorite to get started.</p>`;
localStorage.setItem("bb-cart",JSON.stringify(cart));
}
function addToCart(index){
if(!items[index])return;
cart[index]=Math.min((cart[index]||0)+1,99);
renderCart();
}
function openItem(index){const i=items[index];if(!i)return;document.querySelector("#modalContent").innerHTML=`<div class="modal"><img src="${i.image}" alt="${i.name}"><div><p class="eyebrow">${i.type}</p><h2>${i.name}</h2><p>${i.description}</p><p><b>Ingredients</b><br>${i.ingredients}</p><div class="product-actions"><strong class="price">${i.price}</strong><button class="button modal-add" type="button" data-index="${index}">Add to cart</button></div></div></div>`;document.querySelector("#productModal").showModal()}
document.querySelector("#products").addEventListener("click",e=>{const add=e.target.closest(".add-cart");if(add){e.stopPropagation();addToCart(Number(add.dataset.index));return}const card=e.target.closest(".product");if(card)openItem(Number(card.dataset.index))});
document.querySelector("#products").addEventListener("keydown",e=>{const card=e.target.closest(".product");if(card&&e.target===card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openItem(Number(card.dataset.index))}});
document.querySelector("#modalContent").addEventListener("click",e=>{const add=e.target.closest(".modal-add");if(add){addToCart(Number(add.dataset.index));document.querySelector("#productModal").close()}});
document.querySelector("#openCart").addEventListener("click",()=>cartModal.showModal());
document.querySelector("#closeCart").addEventListener("click",()=>cartModal.close());
cartModal.addEventListener("click",e=>{if(e.target===cartModal)cartModal.close()});
document.querySelector("#cartItems").addEventListener("click",e=>{const button=e.target.closest("[data-action]");if(!button)return;const index=button.dataset.index,action=button.dataset.action;if(action==="increase")cart[index]=Math.min((cart[index]||0)+1,99);if(action==="decrease"){cart[index]=(cart[index]||0)-1;if(cart[index]<=0)delete cart[index]}if(action==="remove")delete cart[index];renderCart()});
document.querySelector("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();const lines=Object.entries(cart).filter(([index,quantity])=>items[Number(index)]&&quantity>0);if(!lines.length){document.querySelector("#checkoutStatus").textContent="Add items to your cart before placing an order.";return}const form=new FormData(e.currentTarget),total=lines.reduce((sum,[index,quantity])=>sum+priceValue(items[Number(index)])*quantity,0),body=[`Name: ${form.get("name")}`,`Email: ${form.get("email")}`,"","Order:",...lines.map(([index,quantity])=>`${quantity} x ${items[Number(index)].name} — ${money(priceValue(items[Number(index)])*quantity)}`),"",`Total: ${money(total)}`,"","Please confirm availability and collection details."].join("\n");document.querySelector("#checkoutStatus").textContent="Opening your email app with the order details.";window.location.href=`mailto:hello@bakerzbite.com?subject=${encodeURIComponent("Bakerz Bite order request")}&body=${encodeURIComponent(body)}`});
renderCart();
document.querySelector(".close").addEventListener("click",()=>document.querySelector("#productModal").close());
document.querySelector("#productModal").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.querySelector("#offersList").innerHTML=offerItems.map(o=>`<article class="offer" style="background-image:url('${o[2]}')"><div><p>TODAY ONLY</p><h3>${o[0]}</h3><p>${o[1]}</p></div></article>`).join("");
const merchItems=[["Bite Ceramic Mug","$14","photo-1514228742587-6b1558fcca3d"],["Canvas Tote Bag","$18","photo-1597633125097-5a9961e1f03d"],["Bakerz Glass Set","$22","photo-1513558161293-cdaf765ed2fd"],["Serving Tray","$28","photo-1499955085172-a104c9463ece"]];
document.querySelector("#merch").innerHTML=merchItems.map(m=>`<article class="merch-card"><img src="https://images.unsplash.com/${m[2]}?auto=format&fit=crop&w=600&q=85" alt="${m[0]}" loading="lazy"><h3>${m[0]}</h3><p>${m[1]}</p></article>`).join("");
const galleryUrls=[items[0].image,items[2].image,items[4].image,items[7].image];
document.querySelector("#galleryImages").innerHTML=galleryUrls.map((url,n)=>`<img src="${url}" alt="Bakery gallery image ${n+1}" loading="lazy">`).join("");
const toggle=document.querySelector("#navToggle"),nav=document.querySelector("#nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
let visits=Number(localStorage.getItem("bb-visits")||1000);if(!sessionStorage.getItem("bb-counted")){visits++;localStorage.setItem("bb-visits",visits);sessionStorage.setItem("bb-counted","yes")}document.querySelector("#visitors").textContent=visits.toLocaleString();
let stars=0;document.querySelectorAll(".stars button").forEach(b=>b.addEventListener("click",()=>{stars=Number(b.dataset.rating);document.querySelectorAll(".stars button").forEach(s=>s.classList.toggle("selected",Number(s.dataset.rating)<=stars))}));
document.querySelector("#feedback").addEventListener("submit",e=>{e.preventDefault();if(!stars){document.querySelector("#status").textContent="Please select a star rating.";return}const data=new FormData(e.currentTarget),rows=JSON.parse(localStorage.getItem("bb-feedback")||"[]");rows.push({name:data.get("name"),message:data.get("message"),rating:stars,date:new Date().toISOString()});localStorage.setItem("bb-feedback",JSON.stringify(rows));document.querySelector("#status").textContent="Thank you! Your feedback has been recorded.";e.currentTarget.reset();stars=0;document.querySelectorAll(".stars button").forEach(s=>s.classList.remove("selected"))});
let where="Locating…";function updateTicker(){const now=new Date();document.querySelector("#ticker").textContent=`✦  ${now.toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"})}  •  ${now.toLocaleTimeString()}  •  ${where}  •  18 Sunshine Avenue, Central City  •  ✦  `}updateTicker();setInterval(updateTicker,1000);
if(navigator.geolocation)navigator.geolocation.getCurrentPosition(()=>{where="Location detected";updateTicker()},()=>{where="Location unavailable";updateTicker()},{timeout:8000});else{where="Geolocation unavailable";updateTicker()}