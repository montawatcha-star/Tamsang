// ------------------------อาหารและเครื่องดื่ม--------------------

let orderCount = 0;

document.getElementById("addBtn").addEventListener("click", addOrder);
// document.getElementById("billBtn").addEventListener("click", OrderBill);

function addOrder() {
  const menu = document.getElementById("menu").value.trim();
  const meat = document.getElementById("meat").value.trim();
  const egg = document.getElementById("egg").value.trim();
  const amount = parseInt(document.getElementById("amount").value);
  const table = document.getElementById("tableNumber").value.trim();
  const price = parseFloat(document.getElementById("Price").value);
  const order = document.getElementById("Order").checked ? "สั่งกลับบ้าน" : "ทานที่ร้าน";
  const append = document.getElementById("append").value.trim();

  if (!menu || !meat || !egg || !amount || !table || !price) {
    alert("กรุณากรอกข้อมูลให้ครบถ้วน");
    return;
  }

  const drinks = [
    { name: "น้ำเปล่า", amount: parseInt(document.getElementById("amount-drink1").value) || 0, price: 10 },
    { name: "เป๊ปซี่", amount: parseInt(document.getElementById("amount-drink2").value) || 0, price: 15 },
    { name: "โค้ก", amount: parseInt(document.getElementById("amount-drink3").value) || 0, price: 15 },
    { name: "ชานม", amount: parseInt(document.getElementById("amount-drink4").value) || 0, price: 20 },
    { name: "โกโก้", amount: parseInt(document.getElementById("amount-drink5").value) || 0, price: 20 },
    { name: "นมชมพู", amount: parseInt(document.getElementById("amount-drink6").value) || 0, price: 20 },
  ];

  let drinkText = "";
  let totalDrink = 0;

  drinks.forEach(d => {
    if (d.amount > 0) {
      drinkText += `${d.name} x ${d.amount} (${d.amount * d.price} บาท), `;
      totalDrink += d.amount * d.price;
    }
  });

  if (drinkText === "") drinkText = "ไม่มีเครื่องดื่ม";

  const totalFood = amount * price;
  const totalPrice = totalFood + totalDrink;

  const ordersContainer = document.getElementById("orders");
  const orderItem = document.createElement("div");
  orderItem.className = "order-item";
  orderItem.dataset.price = totalPrice;

  const orderTextDiv = document.createElement("div");
  orderTextDiv.innerHTML =
    `${menu} ${meat} (${egg}) จำนวน: ${amount} จาน โต๊ะ: ${table}` +
    `<br>ราคาอาหาร: <b>${totalFood} บาท</b> [${order}]` +
    `<br>เครื่องดื่ม: ${drinkText}` + `<br>รวมราคาเครื่องดื่ม: <b>${totalDrink} บาท</b>` +
    `<br>รวมทั้งหมด: <b>${totalPrice} บาท</b>` +
    (append ? `<br>*หมายเหตุ: ${append}` : "");

  const btnGroup = document.createElement("div");
  btnGroup.className = "order-buttons";
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.addEventListener("click", () => {
    orderItem.remove();
  });
  btnGroup.appendChild(deleteBtn);

  orderItem.appendChild(orderTextDiv);
  orderItem.appendChild(btnGroup);
  ordersContainer.appendChild(orderItem);

  resetFoodForm();
}


// function resetOrderCount() {
//   const orders = document.querySelectorAll("#orders .order-item");
//   orders.forEach((item, index) => {
//     const textDiv = item.querySelector("div");
//     const oldText = textDiv.innerHTML;

//     const newText = oldText.replace(/^\d+\.\s*/, "");
//     textDiv.innerHTML = `${index + 1}. ${newText}`;
//   });

//   orderCount = orders.length;
// }

//------------------เปิดปิดหน้า อาหาร เครื่องดื่ม ของหวาน--------------
function Food() {
  document.getElementById("menuContainer").style.display = "block";
  document.getElementById("drink").style.display = "none";
  document.getElementById("Ice").style.display = "none";
  document.getElementById("Addbill2").style.display = "none";
  document.getElementById("Addbill").style.display = "block";
}

function Drink() {
  document.getElementById("menuContainer").style.display = "none";
  document.getElementById("drink").style.display = "block";
  document.getElementById("Ice").style.display = "none";
  document.getElementById("Addbill2").style.display = "none";
  document.getElementById("Addbill").style.display = "block";

}
function ice() {
  document.getElementById("menuContainer").style.display = "none";
  document.getElementById("drink").style.display = "none";
  document.getElementById("Ice").style.display = "block";
  document.getElementById("Addbill2").style.display = "block";
  document.getElementById("Addbill").style.display = "none";
}

function logout() {
  document.getElementById("logout01").style.display = "flex";
}
function confirmLogout() {
  window.location.href = "Login.html";
}

function cancelLogout() {
  document.getElementById("logout01").style.display = "none";
}

// --------------------รีเซ็ตฟอร์มอาหาร------------------------
function resetFoodForm() {
  document.getElementById("menu").value = "";
  document.getElementById("meat").value = "";
  document.getElementById("egg").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("tableNumber").value = "";
  document.getElementById("Price").value = "";
  document.getElementById("Order").checked = false;
  document.getElementById("append").value = "";

  //------------------- รีเซ็ตตัวเลขเครื่องดื่มทั้งหมด------------------
  document.getElementById("amount-drink1").value = "";
  document.getElementById("amount-drink2").value = "";
  document.getElementById("amount-drink3").value = "";
  document.getElementById("amount-drink4").value = "";
  document.getElementById("amount-drink5").value = "";
  document.getElementById("amount-drink6").value = "";
}


//------------------------ของหวาน---------------------
let iceCount = 0;

document.getElementById("addIceBtn").addEventListener("click", addIceOrder);

function addIceOrder() {
  const waterIce = document.getElementById("water-ice").value.trim();
  const top1 = document.getElementById("top1").value.trim();
  const top2 = document.getElementById("top2").value.trim();
  const top3 = document.getElementById("top3").value.trim();
  const amountIce = parseInt(document.getElementById("amount-ice").value);
  const tableice = document.getElementById("tableice").value.trim();
  const priceIce = parseFloat(document.getElementById("Price-ice").value);
  const orderIce = document.getElementById("Order-ice").checked ? "สั่งกลับบ้าน" : "ทานที่ร้าน";
  const appendIce = document.getElementById("append-ice").value.trim();

  if (!waterIce || !amountIce || !tableice || !priceIce) {
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  const totalIce = amountIce * priceIce;

  const iceContainer = document.getElementById("iceorders");
  const iceItem = document.createElement("div");
  iceItem.className = "ice-item";
  iceItem.dataset.price = totalIce;

  const iceTextDiv = document.createElement("div");
  iceTextDiv.innerHTML =
    `${waterIce} | ท๊อปปิ้ง1: ${top1} | ท๊อปปิ้ง2: ${top2} | ท๊อปปิ้ง3: ${top3}` +
    `<br>จำนวน: ${amountIce} ถ้วย | โต๊ะ: ${tableice}` +
    `<br>ราคา: <b>${totalIce} บาท </b>[${orderIce}]` +
    (appendIce ? `<br>*หมายเหตุ: ${appendIce}` : "");

  const iceBtnGroup = document.createElement("div");
  iceBtnGroup.className = "ice-buttons";
  const deleteIceBtn = document.createElement("button");
  deleteIceBtn.textContent = "🗑️";
  deleteIceBtn.addEventListener("click", () => {
    iceItem.remove();
  });
  iceBtnGroup.appendChild(deleteIceBtn);

  iceItem.appendChild(iceTextDiv);
  iceItem.appendChild(iceBtnGroup);
  iceContainer.appendChild(iceItem);

  resetIceForm();
}


// ----------------- รีเซ็ตเลขลำดับ -----------------
// function resetIceCount() {
//   const ices = document.querySelectorAll("#iceorders .ice-item");

//   ices.forEach((item, index) => {
//     const textDiv = item.querySelector("div");
//     const old = textDiv.innerHTML.replace(/^\d+\.\s*/, "");
//     textDiv.innerHTML = `${index + 1}. ${old}`;
//   });

//   iceCount = ices.length;
// }


//--------------------รีเซ็ตฟอร์มของหวาน----------------
function resetIceForm() {
  document.getElementById("water-ice").value = "-";
  document.getElementById("top1").value = "-";
  document.getElementById("top2").value = "-";
  document.getElementById("top3").value = "-";
  document.getElementById("amount-ice").value = "";
  document.getElementById("tableice").value = "-";
  document.getElementById("Price-ice").value = "";
  document.getElementById("Order-ice").checked = false;
  document.getElementById("append-ice").value = "";
}
const modal = document.getElementById("myModal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.querySelector(".close");

// เปิด popup
openBtn.onclick = function () {
  modal.style.display = "flex";
}

// ปิด popup
closeBtn.onclick = function () {
  modal.style.display = "none";
}

// ปิด popup เมื่อคลิกนอกกล่อง
window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
}
// ------------------------ ย้ายรายการไป OrderAll ------------------------
document.getElementById("billBtn").addEventListener("click", () => moveToOrderAll("orders"));
document.getElementById("billsweet")?.addEventListener("click", () => moveToOrderAll("iceorders"));

function moveToOrderAll(sourceId) {
  const sourceDiv = document.getElementById(sourceId);
  const orderAllDiv = document.getElementById("OrderAll");

  if (sourceDiv.children.length === 0) {
    alert("ยังไม่มีรายการให้จดออร์เดอร์");
    return;
  }

  Array.from(sourceDiv.children).forEach(item => {
    const textDiv = item.querySelector("div");
    const clonedItem = document.createElement("div");
    clonedItem.className = item.className;
    clonedItem.dataset.price = item.dataset.price || 0;

    const spanText = document.createElement("span");
    spanText.className = "order-text";
    spanText.textContent = textDiv.textContent;
    clonedItem.appendChild(spanText);

    const btnGroup = document.createElement("div");
    btnGroup.className = "orderall-buttons";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ ลบ";
    deleteBtn.addEventListener("click", () => {
      clonedItem.remove();
      updateAllPrice();
    });

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✅ ทำอาหารเสร็จ";
    doneBtn.addEventListener("click", () => clonedItem.classList.toggle("done"));

    const paidBtn = document.createElement("button");
    paidBtn.textContent = "💰 ชำระเงินสำเร็จ";
    paidBtn.addEventListener("click", () => clonedItem.classList.toggle("paid"));

    btnGroup.appendChild(deleteBtn);
    btnGroup.appendChild(doneBtn);
    btnGroup.appendChild(paidBtn);

    clonedItem.appendChild(btnGroup);
    orderAllDiv.appendChild(clonedItem);
  });

  sourceDiv.innerHTML = "";
  updateAllPrice();
}
// ---------------- updateAllPrice (บวกจาก dataset.price เป็นหลัก) ----------------
function updateAllPrice() {
  let total = 0;
  const items = document.querySelectorAll("#OrderAll [data-price]");
  items.forEach(it => {
    const p = parseFloat(it.dataset.price || 0);
    if (!isNaN(p)) total += p;
  });
  document.getElementById("Allprice").textContent = `ยอดรวมทั้งหมด: ${total} บาท`;
}