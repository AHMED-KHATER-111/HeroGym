// ================== عناصر الفورم (إضافة عضو) ==================
const addProductname1 = document.getElementById("Productname");
const addProductprice1 = document.getElementById("ProductPrice");
const addProductCategory = document.getElementById("Productcategory");
const addProductDesc = document.getElementById("Productdesc");
const addProductImage = document.getElementById("Productimage");
const cliclBtn = document.getElementById("btn");

// ================== عناصر البحث ==================
const rowData = document.getElementById("rowDate");
const searchInput = document.getElementById("searchInput");
const searchMemberBtn = document.getElementById("searchMemberBtn");
const searchSection = document.getElementById("searchSection");

// ================== عناصر مودال التعديل ==================
const updateModal = document.getElementById("updateModal");
const updName = document.getElementById("updName");
const updPrice = document.getElementById("updPrice");
const updCategory = document.getElementById("updCategory");
const updDesc = document.getElementById("updDesc");
const saveBtn = document.getElementById("saveBtn");
const closeModal = document.getElementById("closeModal");

// ================== عناصر مودال الإضافة ==================
const addMemberBtn = document.getElementById("addMemberBtn");
const addModal = document.getElementById("addModal");
const closeAddModal = document.getElementById("closeAddModal");

// ================== بيانات التخزين ==================
let addcontainer = JSON.parse(localStorage.getItem("addcontainer")) || [];
let currentIndex = null;

// عرض أولي
addDisplay(addcontainer);

// ================== إضافة عضو جديد ==================
cliclBtn.addEventListener("click", () => {
  let product1 = {
    image: `image/products/${addProductImage.files[0]?.name}`,
    name: addProductname1.value,
    price: addProductprice1.value,
    Category: addProductCategory.value,
    Desc: addProductDesc.value,
  };

  addcontainer.push(product1);
  localStorage.setItem("addcontainer", JSON.stringify(addcontainer));

  addDisplay(addcontainer);
  clear();
  addModal.style.display = "none"; // نقفل المودال بعد الإضافة
});

// تفريغ الفورم
function clear() {
  addProductname1.value = "";
  addProductprice1.value = "";
  addProductCategory.value = "";
  addProductDesc.value = "";
  addProductImage.value = "";
}

// ================== عرض الكروت ==================
function addDisplay(list) {
  let container = ``;

  for (let i = 0; i < list.length; i++) {
    container += `
      <div class="card">
        <img src="${list[i].image}" height="250" width="400" alt="image" />
        <div class="card-body">
          <h2 class="h3">${list[i].name}</h2>
          <p class="text-secondary">الملاحظات : <span>${list[i].Desc}</span></p>
          <h3 class="h5">نوع الاشتراك : <span>${list[i].Category}</span></h3>
          <h3 class="h5">مدة الاشتراك : <span>${list[i].price}</span></h3>
          <button onclick="addUpdate(${i})" class="btn1 update">Update</button>
          <button onclick="delteProduct(${i})" class="btn1 delete">Delete</button>
        </div>
      </div>`;
  }

  rowData.innerHTML = container;
}

// ================== حذف عضو ==================
function delteProduct(index) {
  addcontainer.splice(index, 1);
  localStorage.setItem("addcontainer", JSON.stringify(addcontainer));
  addDisplay(addcontainer);
}

// ================== تحديث عضو (فتح المودال) ==================
function addUpdate(index) {
  currentIndex = index;

  // نعرض المودال
  updateModal.style.display = "block";

  // نعبّي البيانات القديمة
  updName.value = addcontainer[index].name;
  updPrice.value = addcontainer[index].price;
  updCategory.value = addcontainer[index].Category;
  updDesc.value = addcontainer[index].Desc;
}

// حفظ التعديلات
saveBtn.addEventListener("click", () => {
  if (currentIndex !== null) {
    addcontainer[currentIndex].name = updName.value;
    addcontainer[currentIndex].price = updPrice.value;
    addcontainer[currentIndex].Category = updCategory.value;
    addcontainer[currentIndex].Desc = updDesc.value;

    localStorage.setItem("addcontainer", JSON.stringify(addcontainer));
    addDisplay(addcontainer);

    // نخفي المودال
    updateModal.style.display = "none";
    currentIndex = null;
  }
});

// إغلاق المودال
closeModal.addEventListener("click", () => {
  updateModal.style.display = "none";
  currentIndex = null;
});

// ================== البحث ==================
searchInput.addEventListener("keyup", function () {
  let searchValue = searchInput.value.toLowerCase().trim();

  if (searchValue === "") {
    addDisplay(addcontainer);
    return;
  }

  let foundProducts = addcontainer.filter((product) =>
    product.name.toLowerCase().includes(searchValue)
  );

  if (foundProducts.length > 0) {
    addDisplay(foundProducts);
  } else {
    rowData.innerHTML = "<h2 style='color:red;'>غير مشترك ❌</h2>";
    console.error("No matching product found for:", searchValue);
  }
});

// ================== مودالات الإضافة والبحث ==================
// فتح مودال إضافة عضو
addMemberBtn.addEventListener("click", () => {
  addModal.style.display = "block";
});

// إغلاق مودال إضافة عضو
closeAddModal.addEventListener("click", () => {
  addModal.style.display = "none";
});

// إظهار/إخفاء البحث
searchMemberBtn.addEventListener("click", () => {
  searchSection.style.display =
    searchSection.style.display === "none" ? "block" : "none";
});
