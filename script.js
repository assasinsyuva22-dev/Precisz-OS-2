/*=========================================
 PRECISZ OS v1.2
 Developed by Precisz Analytics and Technology
=========================================*/

//==============================
// DATABASE
//==============================

let appState = {

customers:
JSON.parse(localStorage.getItem("p_customers")) || [],

orders:
JSON.parse(localStorage.getItem("p_orders")) || [],

payments:
JSON.parse(localStorage.getItem("p_payments")) || [],

leads:
JSON.parse(localStorage.getItem("p_leads")) || []

};

//==============================
// START APP
//==============================

document.addEventListener("DOMContentLoaded",()=>{

renderAll();

updateDashboard();

setupForms();

});

//==============================
// SAVE DATABASE
//==============================

function saveDatabase(){

localStorage.setItem(
"p_customers",
JSON.stringify(appState.customers)
);

localStorage.setItem(
"p_orders",
JSON.stringify(appState.orders)
);

localStorage.setItem(
"p_payments",
JSON.stringify(appState.payments)
);

localStorage.setItem(
"p_leads",
JSON.stringify(appState.leads)
);

}

//==============================
// SIDEBAR
//==============================

function toggleSidebar(){

document
.getElementById("sidebar")
.classList.toggle("open");

document
.querySelector(".sidebar-overlay")
.classList.toggle("open");

}

//==============================
// TAB SYSTEM
//==============================

function switchTab(tab){

document
.querySelectorAll(".tab-content")
.forEach(x=>x.classList.remove("active"));

document
.querySelectorAll(".nav-item")
.forEach(x=>x.classList.remove("active"));

document
.getElementById(tab)
.classList.add("active");

event.currentTarget
.classList.add("active");

if(window.innerWidth<768){

toggleSidebar();

}

if(tab==="dashboard"||tab==="reports"){

updateDashboard();

}

}

//==============================
// MODALS
//==============================

function openModal(id){

document
.getElementById(id)
.classList.add("active");

}

function closeModal(id){

let modal=document.getElementById(id);

modal.classList.remove("active");

modal.querySelector("form").reset();

}

//==============================
// REFRESH
//==============================

function renderAll(){

renderCustomers();

renderOrders();

renderPayments();

renderLeads();

updateDashboard();

saveDatabase();

}

//==============================
// DASHBOARD
//==============================

function updateDashboard(){

const today=
new Date().toISOString().split("T")[0];

const month=
today.substring(0,7);

//------------------------------

const todayPayments=

appState.payments.filter(

x=>x.date===today

);

const monthPayments=

appState.payments.filter(

x=>x.date.startsWith(month)

);

//------------------------------

const todayRevenue=

todayPayments.reduce(

(a,b)=>a+Number(b.amount),

0

);

const monthRevenue=

monthPayments.reduce(

(a,b)=>a+Number(b.amount),

0

);

const totalRevenue=

appState.payments.reduce(

(a,b)=>a+Number(b.amount),

0

);

//------------------------------

document.getElementById(

"dash-today-revenue"

).innerHTML=

formatMoney(todayRevenue);

document.getElementById(

"dash-monthly-revenue"

).innerHTML=

formatMoney(monthRevenue);

document.getElementById(

"dash-total-revenue"

).innerHTML=

formatMoney(totalRevenue);

document.getElementById(

"dash-today-collection"

).innerHTML=

formatMoney(todayRevenue);

document.getElementById(

"dash-monthly-collection"

).innerHTML=

formatMoney(monthRevenue);

//------------------------------

document.getElementById(

"dash-active-orders"

).innerHTML=

appState.orders.filter(

x=>x.status!="Completed"

).length;

document.getElementById(

"dash-total-clients"

).innerHTML=

appState.customers.length;

document.getElementById(

"dash-today-followups"

).innerHTML=

appState.leads.filter(

x=>x.nextFollowup===today

).length;

document.getElementById(

"dash-shops-visited"

).innerHTML=

appState.leads.filter(

x=>x.visitedDate===today

).length;

//------------------------------

document.getElementById(

"rep-revenue"

).innerHTML=

formatMoney(totalRevenue);

document.getElementById("rep-profit").innerHTML =
formatMoney(totalRevenue);

let conversion=

appState.leads.length

?

(

appState.customers.length

/

appState.leads.length

*100

).toFixed(0)

:

0;

document.getElementById(

"rep-conversion"

).innerHTML=

conversion+"%";

}
/*=========================================
CUSTOMERS
=========================================*/

function renderCustomers(){

//==============================
// Desktop Table
//==============================

const table=document.getElementById("customer-table-body");

table.innerHTML="";

appState.customers.forEach((c,index)=>{

table.innerHTML+=`

<tr>

<td>${c.name}</td>

<td>${c.businessName}</td>

<td>${c.phone}</td>

<td>${c.whatsapp}</td>

<td>${c.type}</td>

<td>${c.address}</td>

<td>${c.date}</td>

<td>

<span class="status-badge-pill">

${c.status}

</span>

</td>

<td>

<button
class="action-btn edit-btn"
onclick="editCustomer(${index})">

✏️

</button>

<button
class="action-btn delete-btn"
onclick="deleteCustomer(${index})">

🗑️

</button>

</td>

</tr>

`;

});

//==============================
// Mobile Cards
//==============================

const cards=document.getElementById(

"customer-card-container"

);

cards.innerHTML="";

appState.customers.forEach((c,index)=>{

cards.innerHTML+=`

<div class="mobile-card">

<h3>

👤 ${c.name}

</h3>

<p>

<strong>🏢 Business</strong>

<br>

${c.businessName}

</p>

<p>

<strong>📞 Phone</strong>

<br>

${c.phone}

</p>

<p>

<strong>💬 WhatsApp</strong>

<br>

${c.whatsapp}

</p>

<p>

<strong>📍 Address</strong>

<br>

${c.address}

</p>

<p>

<strong>📅 Meeting</strong>

<br>

${c.date}

</p>

<p>

<strong>Status</strong>

<br>

<span class="status-badge-pill">

${c.status}

</span>

</p>

<div class="mobile-actions">

<button

class="btn-primary"

onclick="editCustomer(${index})">

Edit

</button>

<button

class="btn-danger"

onclick="deleteCustomer(${index})">

Delete

</button>

</div>

</div>

`;

});

}

/*=========================================
DELETE CUSTOMER
=========================================*/

function deleteCustomer(index){

if(

confirm(

"Delete this customer?"

)

){

appState.customers.splice(index,1);

renderAll();

}

}

/*=========================================
EDIT CUSTOMER
=========================================*/

function editCustomer(index){

let c=appState.customers[index];

openModal("customerModal");

let f=document

.getElementById("customerForm")

.querySelectorAll(

"input,select"

);

f[0].value=c.name;

f[1].value=c.businessName;

f[2].value=c.phone;

f[3].value=c.whatsapp;

f[4].value=c.type;

f[5].value=c.address;

f[6].value=c.date;

f[7].value=c.status;

// Remove old record

appState.customers.splice(index,1);

}

/*=========================================
SEARCH CUSTOMER
=========================================*/

function searchCustomers(){

let keyword=

document

.getElementById("customerSearch")

.value

.toLowerCase();

document

.querySelectorAll(

"#customer-table-body tr"

)

.forEach(row=>{

row.style.display=

row.innerText

.toLowerCase()

.includes(keyword)

?

""

:

"none";

});

document

.querySelectorAll(

"#customer-card-container .mobile-card"

)

.forEach(card=>{

card.style.display=

card.innerText

.toLowerCase()

.includes(keyword)

?

"block"

:

"none";

});

}
/*=========================================
ORDERS
=========================================*/

function renderOrders(){

const table=document.getElementById("order-table-body");
const cards=document.getElementById("order-card-container");

table.innerHTML="";
cards.innerHTML="";

appState.orders.forEach((o,index)=>{

let remaining=Number(o.amount)-Number(o.advance);

table.innerHTML+=`

<tr>

<td>${o.id}</td>

<td>${o.client}</td>

<td>${o.service}</td>

<td>${formatMoney(o.amount)}</td>

<td>${formatMoney(o.advance)}</td>

<td>${formatMoney(remaining)}</td>

<td>${o.dueDate}</td>

<td><span class="status-badge-pill">${o.status}</span></td>

<td>

<button class="action-btn edit-btn"
onclick="editOrder(${index})">

✏️

</button>

<button class="action-btn delete-btn"
onclick="deleteOrder(${index})">

🗑️

</button>

</td>

</tr>

`;

cards.innerHTML+=`

<div class="mobile-card">

<h3>📦 ${o.id}</h3>

<p><strong>👤 Client</strong><br>${o.client}</p>

<p><strong>💼 Service</strong><br>${o.service}</p>

<p><strong>💰 Amount</strong><br>${formatMoney(o.amount)}</p>

<p><strong>💵 Advance</strong><br>${formatMoney(o.advance)}</p>

<p><strong>📉 Remaining</strong><br>${formatMoney(remaining)}</p>

<p><strong>📅 Due Date</strong><br>${o.dueDate}</p>

<p><span class="status-badge-pill">${o.status}</span></p>

<div class="mobile-actions">

<button class="btn-primary"
onclick="editOrder(${index})">

Edit

</button>

<button class="btn-danger"
onclick="deleteOrder(${index})">

Delete

</button>

</div>

</div>

`;

});

}

function deleteOrder(index){

if(confirm("Delete this order?")){

appState.orders.splice(index,1);

renderAll();

}

}

/*=========================================
PAYMENTS
=========================================*/

function renderPayments(){

const table=document.getElementById("payment-table-body");
const cards=document.getElementById("payment-card-container");

table.innerHTML="";
cards.innerHTML="";

appState.payments.forEach((p,index)=>{

table.innerHTML+=`

<tr>

<td>INV-${p.invoice}</td>

<td>${p.client}</td>

<td>${formatMoney(p.amount)}</td>

<td>${p.date}</td>

<td>${p.method}</td>

<td>

<button class="action-btn delete-btn"
onclick="deletePayment(${index})">

🗑️

</button>

</td>

</tr>

`;

cards.innerHTML+=`

<div class="mobile-card">

<h3>💳 INV-${p.invoice}</h3>

<p><strong>👤 Client</strong><br>${p.client}</p>

<p><strong>💰 Amount</strong><br>${formatMoney(p.amount)}</p>

<p><strong>📅 Date</strong><br>${p.date}</p>

<p><strong>🏦 Method</strong><br>${p.method}</p>

<div class="mobile-actions">

<button class="btn-danger"
onclick="deletePayment(${index})">

Delete

</button>

</div>

</div>

`;

});

}

function deletePayment(index){

if(confirm("Delete this payment?")){

appState.payments.splice(index,1);

renderAll();

}

}

/*=========================================
LEADS
=========================================*/

function renderLeads(){

const table=document.getElementById("lead-table-body");
const cards=document.getElementById("lead-card-container");

table.innerHTML="";
cards.innerHTML="";

appState.leads.forEach((l,index)=>{

table.innerHTML+=`

<tr>

<td>${l.shopName}</td>

<td>${l.ownerName}</td>

<td>${l.phone}</td>

<td>${l.type}</td>

<td>${l.visitedDate}</td>

<td>${l.nextFollowup}</td>

<td>${l.notes}</td>

<td>

<button class="action-btn delete-btn"
onclick="deleteLead(${index})">

🗑️

</button>

</td>

</tr>

`;

cards.innerHTML+=`

<div class="mobile-card">

<h3>🏪 ${l.shopName}</h3>

<p><strong>👤 Owner</strong><br>${l.ownerName}</p>

<p><strong>📞 Phone</strong><br>${l.phone}</p>

<p><strong>🏢 Business</strong><br>${l.type}</p>

<p><strong>📅 Visited</strong><br>${l.visitedDate}</p>

<p><strong>⏰ Follow-up</strong><br>${l.nextFollowup}</p>

<p><strong>📝 Notes</strong><br>${l.notes}</p>

<div class="mobile-actions">

<button class="btn-danger"
onclick="deleteLead(${index})">

Delete

</button>

</div>

</div>

`;

});

}

function deleteLead(index){

if(confirm("Delete this lead?")){

appState.leads.splice(index,1);

renderAll();

}

}
/*=========================================
FORM HANDLERS
=========================================*/

function setupForms(){

/*------------ CUSTOMER ------------*/

document.getElementById("customerForm")
.addEventListener("submit",function(e){

e.preventDefault();

let f=this.querySelectorAll("input,select");

appState.customers.push({

name:f[0].value,

businessName:f[1].value,

phone:f[2].value,

whatsapp:f[3].value,

type:f[4].value,

address:f[5].value,

date:f[6].value,

status:f[7].value

});

renderAll();

closeModal("customerModal");

});

/*------------ ORDER ------------*/

document.getElementById("orderForm")
.addEventListener("submit",function(e){

e.preventDefault();

let f=this.querySelectorAll("input,select");

appState.orders.push({

id:f[0].value,

client:f[1].value,

service:f[2].value,

amount:Number(f[3].value),

advance:Number(f[4].value),

dueDate:f[5].value,

status:f[6].value

});

renderAll();

closeModal("orderModal");

});

/*------------ PAYMENT ------------*/

document.getElementById("paymentForm")
.addEventListener("submit",function(e){

e.preventDefault();

let f=this.querySelectorAll("input,select");

let invoice=

String(appState.payments.length+1)

.padStart(4,"0");

appState.payments.push({

invoice:invoice,

client:f[1].value,

amount:Number(f[2].value),

date:f[3].value,

method:f[4].value

});

renderAll();

closeModal("paymentModal");

});

/*------------ LEAD ------------*/

document.getElementById("leadForm")
.addEventListener("submit",function(e){

e.preventDefault();

let f=this.querySelectorAll("input,textarea");

appState.leads.push({

shopName:f[0].value,

ownerName:f[1].value,

phone:f[2].value,

type:f[3].value,

visitedDate:f[4].value,

nextFollowup:f[5].value,

notes:f[6].value

});

renderAll();

closeModal("leadModal");

});

}

/*=========================================
SEARCH ORDERS
=========================================*/

function searchOrders(){

let keyword=

document.getElementById("orderSearch")

.value.toLowerCase();

document.querySelectorAll(

"#order-table-body tr"

).forEach(row=>{

row.style.display=

row.innerText.toLowerCase()

.includes(keyword)

?

""

:

"none";

});

document.querySelectorAll(

"#order-card-container .mobile-card"

).forEach(card=>{

card.style.display=

card.innerText.toLowerCase()

.includes(keyword)

?

"block"

:

"none";

});

}

/*=========================================
SEARCH PAYMENTS
=========================================*/

function searchPayments(){

let keyword=

document.getElementById("paymentSearch")

.value.toLowerCase();

document.querySelectorAll(

"#payment-table-body tr"

).forEach(row=>{

row.style.display=

row.innerText.toLowerCase()

.includes(keyword)

?

""

:

"none";

});

document.querySelectorAll(

"#payment-card-container .mobile-card"

).forEach(card=>{

card.style.display=

card.innerText.toLowerCase()

.includes(keyword)

?

"block"

:

"none";

});

}

/*=========================================
SEARCH LEADS
=========================================*/

function searchLeads(){

let keyword=

document.getElementById("leadSearch")

.value.toLowerCase();

document.querySelectorAll(

"#lead-table-body tr"

).forEach(row=>{

row.style.display=

row.innerText.toLowerCase()

.includes(keyword)

?

""

:

"none";

});

document.querySelectorAll(

"#lead-card-container .mobile-card"

).forEach(card=>{

card.style.display=

card.innerText.toLowerCase()

.includes(keyword)

?

"block"

:

"none";

});

}
/*=========================================
PRECISZ OS v1.2
UTILITY FUNCTIONS
=========================================*/

//=========================================
// FORMAT MONEY
//=========================================

function formatMoney(amount){

amount=Number(amount)||0;

return "₹"+amount.toLocaleString(

"en-IN",

{

minimumFractionDigits:2,

maximumFractionDigits:2

}

);

}

//=========================================
// EXPORT DATA
//=========================================

function exportData(){

const data=JSON.stringify(

appState,

null,

2

);

const blob=new Blob(

[data],

{

type:"application/json"

}

);

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="Precisz_OS_Backup.json";

a.click();

URL.revokeObjectURL(url);

alert("✅ Data exported successfully.");

}

//=========================================
// RESET DATABASE
//=========================================

function clearAllData(){

let confirmDelete=confirm(

"⚠️ Delete all Customers, Orders, Payments and Leads?"

);

if(!confirmDelete){

return;

}

localStorage.removeItem("p_customers");

localStorage.removeItem("p_orders");

localStorage.removeItem("p_payments");

localStorage.removeItem("p_leads");

appState={

customers:[],

orders:[],

payments:[],

leads:[]

};

renderAll();

alert("✅ System Reset Successful.");

}

//=========================================
// AUTO SAVE
//=========================================

window.addEventListener(

"beforeunload",

()=>{

saveDatabase();

}

);

//=========================================
// AUTO CLOSE MODAL
//=========================================

window.onclick=function(event){

document

.querySelectorAll(".modal")

.forEach(modal=>{

if(event.target===modal){

closeModal(modal.id);

}

});

};

//=========================================
// APP READY
//=========================================

console.log(

"%cPrecisz OS v1.2",

"color:#2563eb;font-size:20px;font-weight:bold"

);

console.log(

"Developed by Precisz Analytics and Technology"

);

console.log(

"Founder : Yuvaraj"

);