"use strict";

/* =========================================
   RESTAURANT MANAGEMENT SYSTEM
   JAVASCRIPT FILE
========================================= */

/* ---------- STORAGE ---------- */

const STORAGE = {
  users: "restaurant_users",
  products: "restaurant_products",
  categories: "restaurant_categories",
  customers: "restaurant_customers",
  employees: "restaurant_employees",
  orders: "restaurant_orders",
  payments: "restaurant_payments",
  feedback: "restaurant_feedback",
};

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function money(amount) {
  return "$" + Number(amount || 0).toFixed(2);
}

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function makeId(prefix) {
  return prefix + Date.now() + Math.floor(Math.random() * 1000);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString();
}

/* ---------- DEFAULT DATA ---------- */

function initializeData() {
  if (!localStorage.getItem(STORAGE.users)) {
    saveData(STORAGE.users, [
      {
        id: "admin",
        username: "admin",
        password: "admin123",
        name: "Administrator",
        role: "Admin",
      },
    ]);
  }

  if (!getData(STORAGE.categories).length) {
    saveData(STORAGE.categories, [
      { id: "c1", name: "Burgers & Sandwiches" },
      { id: "c2", name: "Pizza & Pasta" },
      { id: "c3", name: "Chicken & Meat" },
      { id: "c4", name: "Rice & Local Meals" },
      { id: "c5", name: "Seafood" },
      { id: "c6", name: "Breakfast" },
      { id: "c7", name: "Desserts" },
      { id: "c8", name: "Hot Drinks" },
      { id: "c9", name: "Cold Drinks & Juices" },
      { id: "c10", name: "Salads & Sides" },
    ]);
  }

  if (!getData(STORAGE.products).length) {
    saveData(STORAGE.products, [
      {
        id: "p1",
        name: "Classic Burger",
        category: "Burgers & Sandwiches",
        price: 6,
        stock: 30,
      },
      {
        id: "p2",
        name: "Cheese Burger",
        category: "Burgers & Sandwiches",
        price: 7,
        stock: 25,
      },
      {
        id: "p3",
        name: "Chicken Sandwich",
        category: "Burgers & Sandwiches",
        price: 5,
        stock: 20,
      },
      {
        id: "p4",
        name: "Margherita Pizza",
        category: "Pizza & Pasta",
        price: 10,
        stock: 15,
      },
      {
        id: "p5",
        name: "Chicken Pizza",
        category: "Pizza & Pasta",
        price: 12,
        stock: 15,
      },
      {
        id: "p6",
        name: "Spaghetti",
        category: "Pizza & Pasta",
        price: 8,
        stock: 20,
      },
      {
        id: "p7",
        name: "Grilled Chicken",
        category: "Chicken & Meat",
        price: 9,
        stock: 20,
      },
      {
        id: "p8",
        name: "Beef Steak",
        category: "Chicken & Meat",
        price: 14,
        stock: 10,
      },
      {
        id: "p9",
        name: "Chicken Rice",
        category: "Rice & Local Meals",
        price: 7,
        stock: 25,
      },
      {
        id: "p10",
        name: "Bariis & Hilib",
        category: "Rice & Local Meals",
        price: 8,
        stock: 20,
      },
      {
        id: "p11",
        name: "Grilled Fish",
        category: "Seafood",
        price: 13,
        stock: 10,
      },
      {
        id: "p12",
        name: "Omelette",
        category: "Breakfast",
        price: 4,
        stock: 20,
      },
      {
        id: "p13",
        name: "Pancakes",
        category: "Breakfast",
        price: 5,
        stock: 15,
      },
      {
        id: "p14",
        name: "Chocolate Cake",
        category: "Desserts",
        price: 4,
        stock: 15,
      },
      {
        id: "p15",
        name: "Coffee",
        category: "Hot Drinks",
        price: 2,
        stock: 40,
      },
      { id: "p16", name: "Tea", category: "Hot Drinks", price: 1, stock: 40 },
      {
        id: "p17",
        name: "Fresh Juice",
        category: "Cold Drinks & Juices",
        price: 3,
        stock: 30,
      },
      {
        id: "p18",
        name: "Water",
        category: "Cold Drinks & Juices",
        price: 1,
        stock: 50,
      },
    ]);
  }

  if (!getData(STORAGE.customers).length) {
    saveData(STORAGE.customers, [
      { id: "cu1", name: "Ahmed Ali", phone: "0610000001" },
      { id: "cu2", name: "Amina Hassan", phone: "0610000002" },
      { id: "cu3", name: "Mohamed Omar", phone: "0610000003" },
      { id: "cu4", name: "Fatima Abdi", phone: "0610000004" },
    ]);
  }

  if (!getData(STORAGE.employees).length) {
    saveData(STORAGE.employees, [
      { id: "e1", name: "Administrator", role: "Admin", phone: "0611111111" },
      { id: "e2", name: "Ahmed", role: "Waiter", phone: "0611111112" },
      { id: "e3", name: "Amina", role: "Cashier", phone: "0611111113" },
      { id: "e4", name: "Mohamed", role: "Waiter", phone: "0611111114" },
      { id: "e5", name: "Hassan", role: "Chef", phone: "0611111115" },
    ]);
  }

  [STORAGE.orders, STORAGE.payments, STORAGE.feedback].forEach((key) => {
    if (!localStorage.getItem(key)) saveData(key, []);
  });
}

/* ---------- APP STATE ---------- */

let currentUser = null;
let currentPage = "dashboard";
let orderItems = [];

const pageTitles = {
  dashboard: "Dashboard",
  orders: "Orders",
  products: "Products",
  categories: "Categories",
  customers: "Customers",
  employees: "Employees",
  payments: "Payments",
  feedback: "Feedback",
  reports: "Reports",
  settings: "Settings",
};

/* ---------- ELEMENT HELPERS ---------- */

function $(id) {
  return document.getElementById(id);
}

function notify(message) {
  alert(message);
}

function pageContent() {
  return $("pageContent");
}

function setPageTitle(title) {
  if ($("pageTitle")) $("pageTitle").textContent = title;
}

function showLogin() {
  $("loginSection").classList.remove("d-none");
  $("dashboardSection").classList.add("d-none");
}

function showDashboard() {
  $("loginSection").classList.add("d-none");
  $("dashboardSection").classList.remove("d-none");
  $("adminName").textContent = currentUser?.name || "Administrator";
  $("currentDate").textContent = new Date().toLocaleDateString();
  renderPage("dashboard");
}

/* ---------- LOGIN ---------- */

function login(event) {
  event.preventDefault();

  const username = $("username").value.trim();
  const password = $("password").value;

  const users = getData(STORAGE.users);

  const user = users.find(
    (item) => item.username === username && item.password === password,
  );

  if (!user) {
    $("loginError").textContent = "Incorrect username or password.";
    return;
  }

  currentUser = user;

  sessionStorage.setItem("restaurant_logged_in", JSON.stringify(user));

  $("loginError").textContent = "";

  showDashboard();
}

function logout() {
  if (!confirm("Are you sure you want to logout?")) return;

  sessionStorage.removeItem("restaurant_logged_in");
  currentUser = null;
  showLogin();
}

/* ---------- NAVIGATION ---------- */

function renderPage(page) {
  currentPage = page;

  document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });

  setPageTitle(pageTitles[page] || "Restaurant");

  const renderers = {
    dashboard: renderDashboard,
    orders: renderOrders,
    products: renderProducts,
    categories: renderCategories,
    customers: renderCustomers,
    employees: renderEmployees,
    payments: renderPayments,
    feedback: renderFeedback,
    reports: renderReports,
    settings: renderSettings,
  };

  pageContent().innerHTML = "";

  if (renderers[page]) renderers[page]();
}

function navigate(event) {
  const link = event.target.closest("[data-page]");
  if (!link) return;

  event.preventDefault();

  renderPage(link.dataset.page);

  $("sidebar").classList.remove("show");
}

/* ---------- DASHBOARD ---------- */

function renderDashboard() {
  const orders = getData(STORAGE.orders);
  const products = getData(STORAGE.products);
  const customers = getData(STORAGE.customers);
  const payments = getData(STORAGE.payments);

  const totalSales = payments.reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0,
  );

  const pendingOrders = orders.filter(
    (order) => order.paymentStatus !== "Paid",
  ).length;

  pageContent().innerHTML = `
    <div class="dashboard-hero">
      <div>
        <h2>Welcome to Restaurant Management</h2>
        <p>Manage your restaurant, orders, products and customers in one place.</p>
      </div>
    </div>

    <div class="row g-3 mb-4">

      <div class="col-md-6 col-xl-3">
        <div class="stat-card">
          <div class="stat-icon icon-orange"><i class="bi bi-receipt"></i></div>
          <h3>${orders.length}</h3>
          <p>Total Orders</p>
        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="stat-card">
          <div class="stat-icon icon-blue"><i class="bi bi-basket"></i></div>
          <h3>${products.length}</h3>
          <p>Total Products</p>
        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="stat-card">
          <div class="stat-icon icon-green"><i class="bi bi-currency-dollar"></i></div>
          <h3>${money(totalSales)}</h3>
          <p>Total Payments</p>
        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="stat-card">
          <div class="stat-icon icon-purple"><i class="bi bi-people"></i></div>
          <h3>${customers.length}</h3>
          <p>Total Customers</p>
        </div>
      </div>

    </div>

    <div class="row g-3">

      <div class="col-lg-6">
        <div class="content-card">
          <h5>Recent Orders</h5>
          ${
            orders.length
              ? `
            <div class="table-responsive">
              <table class="table">
                <thead>
                  <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>
                </thead>
                <tbody>
                  ${orders
                    .slice(-5)
                    .reverse()
                    .map(
                      (order) => `
                    <tr>
                      <td>#${order.number}</td>
                      <td>${escapeHTML(order.customer)}</td>
                      <td>${money(order.total)}</td>
                      <td>${statusBadge(order.paymentStatus)}</td>
                    </tr>
                  `,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
              : `<div class="empty-state"><i class="bi bi-receipt"></i><h5>No orders yet</h5></div>`
          }
        </div>
      </div>

      <div class="col-lg-6">
        <div class="content-card">
          <h5>Restaurant Overview</h5>
          <p class="mb-3">Pending Payments: <strong>${pendingOrders}</strong></p>
          <p class="mb-3">Completed Payments: <strong>${payments.length}</strong></p>
          <p class="mb-0">Registered Customers: <strong>${customers.length}</strong></p>
        </div>
      </div>

    </div>
  `;
}

function statusBadge(status) {
  if (status === "Paid") {
    return `<span class="badge status-paid">Paid</span>`;
  }

  if (status === "Cancelled") {
    return `<span class="badge status-cancelled">Cancelled</span>`;
  }

  return `<span class="badge status-pending">Unpaid</span>`;
}

/* ---------- PRODUCTS ---------- */

function renderProducts() {
  const products = getData(STORAGE.products);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div>
        <h2>Products</h2>
        <p>Manage restaurant food and drink products.</p>
      </div>
      <button class="btn btn-primary" onclick="productForm()">
        <i class="bi bi-plus-lg"></i> Add Product
      </button>
    </div>

    <div class="content-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr><th>#</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${products
              .map(
                (product, index) => `
              <tr>
                <td>${index + 1}</td>
                <td><strong>${escapeHTML(product.name)}</strong></td>
                <td>${escapeHTML(product.category)}</td>
                <td>${money(product.price)}</td>
                <td>${product.stock}</td>
                <td>
                  <button class="btn btn-sm btn-outline-primary" onclick="productForm('${product.id}')"><i class="bi bi-pencil"></i></button>
                  <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct('${product.id}')"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function productForm(id = "") {
  const products = getData(STORAGE.products);
  const categories = getData(STORAGE.categories);
  const product = products.find((item) => item.id === id);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>${product ? "Edit Product" : "Add Product"}</h2></div>
      <button class="btn btn-light" onclick="renderPage('products')">Back</button>
    </div>

    <div class="content-card">
      <form id="productForm">
        <div class="row g-3">

          <div class="col-md-6">
            <label class="form-label">Product Name</label>
            <input class="form-control" id="productName" value="${escapeHTML(product?.name || "")}" required>
          </div>

          <div class="col-md-6">
            <label class="form-label">Category</label>
            <select class="form-select" id="productCategory" required>
              <option value="">Select Category</option>
              ${categories
                .map(
                  (category) => `
                <option value="${escapeHTML(category.name)}" ${product?.category === category.name ? "selected" : ""}>
                  ${escapeHTML(category.name)}
                </option>
              `,
                )
                .join("")}
            </select>
          </div>

          <div class="col-md-6">
            <label class="form-label">Price ($)</label>
            <input type="number" min="0.01" step="0.01" class="form-control" id="productPrice" value="${product?.price ?? ""}" required>
          </div>

          <div class="col-md-6">
            <label class="form-label">Stock Quantity</label>
            <input type="number" min="0" step="1" class="form-control" id="productStock" value="${product?.stock ?? 0}" required>
          </div>

        </div>

        <div class="mt-4">
          <button class="btn btn-primary">Save Product</button>
          <button type="button" class="btn btn-light" onclick="renderPage('products')">Cancel</button>
        </div>
      </form>
    </div>
  `;

  $("productForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("productName").value.trim();
    const category = $("productCategory").value;
    const price = Number($("productPrice").value);
    const stock = Number($("productStock").value);

    if (!name || !category || price <= 0 || stock < 0) {
      notify("Please enter valid product information.");
      return;
    }

    const data = getData(STORAGE.products);

    if (product) {
      const index = data.findIndex((item) => item.id === id);
      data[index] = { ...product, name, category, price, stock };
    } else {
      data.push({ id: makeId("p"), name, category, price, stock });
    }

    saveData(STORAGE.products, data);
    notify("Product saved successfully.");
    renderPage("products");
  });
}

function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  saveData(
    STORAGE.products,
    getData(STORAGE.products).filter((item) => item.id !== id),
  );

  renderPage("products");
}

/* ---------- CATEGORIES ---------- */

function renderCategories() {
  const categories = getData(STORAGE.categories);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Categories</h2><p>Manage product categories.</p></div>
      <button class="btn btn-primary" onclick="categoryForm()">Add Category</button>
    </div>

    <div class="content-card">
      <div class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Category Name</th><th>Actions</th></tr></thead>
          <tbody>
            ${categories
              .map(
                (category, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(category.name)}</td>
                <td>
                  <button class="btn btn-sm btn-outline-primary" onclick="categoryForm('${category.id}')"><i class="bi bi-pencil"></i></button>
                  <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory('${category.id}')"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function categoryForm(id = "") {
  const categories = getData(STORAGE.categories);
  const category = categories.find((item) => item.id === id);

  const name = prompt("Enter category name:", category?.name || "");
  if (name === null) return;

  const cleanName = name.trim();
  if (!cleanName) return notify("Category name is required.");

  if (
    categories.some(
      (item) =>
        item.name.toLowerCase() === cleanName.toLowerCase() && item.id !== id,
    )
  ) {
    return notify("This category already exists.");
  }

  if (category) {
    category.name = cleanName;
  } else {
    categories.push({ id: makeId("c"), name: cleanName });
  }

  saveData(STORAGE.categories, categories);
  renderPage("categories");
}

function deleteCategory(id) {
  const categories = getData(STORAGE.categories);
  const category = categories.find((item) => item.id === id);

  if (!category) return;

  const used = getData(STORAGE.products).some(
    (product) => product.category === category.name,
  );

  if (used) return notify("This category is being used by products.");

  if (!confirm("Delete this category?")) return;

  saveData(
    STORAGE.categories,
    categories.filter((item) => item.id !== id),
  );
  renderPage("categories");
}

/* ---------- CUSTOMERS ---------- */

function renderCustomers() {
  const customers = getData(STORAGE.customers);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Customers</h2><p>Manage restaurant customers.</p></div>
      <button class="btn btn-primary" onclick="customerForm()">Add Customer</button>
    </div>

    <div class="content-card">
      <div class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Actions</th></tr></thead>
          <tbody>
            ${customers
              .map(
                (customer, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(customer.name)}</td>
                <td>${escapeHTML(customer.phone)}</td>
                <td>
                  <button class="btn btn-sm btn-outline-primary" onclick="customerForm('${customer.id}')"><i class="bi bi-pencil"></i></button>
                  <button class="btn btn-sm btn-outline-danger" onclick="deleteCustomer('${customer.id}')"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function validPersonName(name) {
  return /^[\p{L}][\p{L} .'-]{1,59}$/u.test(name.trim());
}

function customerForm(id = "") {
  const customers = getData(STORAGE.customers);
  const customer = customers.find((item) => item.id === id);

  pageContent().innerHTML = `
    <div class="page-heading">
      <h2>${customer ? "Edit Customer" : "Add Customer"}</h2>
      <button class="btn btn-light" onclick="renderPage('customers')">Back</button>
    </div>

    <div class="content-card">
      <form id="customerForm">
        <div class="mb-3">
          <label class="form-label">Customer Name</label>
          <input class="form-control" id="customerName" value="${escapeHTML(customer?.name || "")}" required>
        </div>

        <div class="mb-3">
          <label class="form-label">Phone Number</label>
          <input class="form-control" id="customerPhone" value="${escapeHTML(customer?.phone || "")}" required>
        </div>

        <button class="btn btn-primary">Save Customer</button>
      </form>
    </div>
  `;

  $("customerForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("customerName").value.trim();
    const phone = $("customerPhone").value.trim();

    if (!validPersonName(name)) {
      return notify("Enter a valid customer name using letters only.");
    }

    if (!phone) return notify("Phone number is required.");

    const data = getData(STORAGE.customers);

    if (customer) {
      const index = data.findIndex((item) => item.id === id);
      data[index] = { ...customer, name, phone };
    } else {
      data.push({ id: makeId("cu"), name, phone });
    }

    saveData(STORAGE.customers, data);
    notify("Customer saved successfully.");
    renderPage("customers");
  });
}

function deleteCustomer(id) {
  const customer = getData(STORAGE.customers).find((item) => item.id === id);
  if (!customer) return;

  const used = getData(STORAGE.orders).some(
    (order) => order.customer === customer.name,
  );

  if (used) return notify("This customer has orders and cannot be deleted.");

  if (!confirm("Delete this customer?")) return;

  saveData(
    STORAGE.customers,
    getData(STORAGE.customers).filter((item) => item.id !== id),
  );

  renderPage("customers");
}

/* ---------- EMPLOYEES ---------- */

function renderEmployees() {
  const employees = getData(STORAGE.employees);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Employees</h2><p>Manage restaurant staff.</p></div>
      <button class="btn btn-primary" onclick="employeeForm()">Add Employee</button>
    </div>

    <div class="content-card">
      <div class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Name</th><th>Role</th><th>Phone</th><th>Actions</th></tr></thead>
          <tbody>
            ${employees
              .map(
                (employee, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(employee.name)}</td>
                <td>${escapeHTML(employee.role)}</td>
                <td>${escapeHTML(employee.phone)}</td>
                <td>
                  <button class="btn btn-sm btn-outline-primary" onclick="employeeForm('${employee.id}')"><i class="bi bi-pencil"></i></button>
                  <button class="btn btn-sm btn-outline-danger" onclick="deleteEmployee('${employee.id}')"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function employeeForm(id = "") {
  const employees = getData(STORAGE.employees);
  const employee = employees.find((item) => item.id === id);

  const name = prompt("Employee name:", employee?.name || "");
  if (name === null) return;

  if (!validPersonName(name)) return notify("Enter a valid employee name.");

  const role = prompt(
    "Role (Admin, Waiter, Cashier, Chef):",
    employee?.role || "Waiter",
  );
  if (role === null || !role.trim()) return;

  const phone = prompt("Phone number:", employee?.phone || "");
  if (phone === null) return;

  if (employee) {
    employee.name = name.trim();
    employee.role = role.trim();
    employee.phone = phone.trim();
  } else {
    employees.push({
      id: makeId("e"),
      name: name.trim(),
      role: role.trim(),
      phone: phone.trim(),
    });
  }

  saveData(STORAGE.employees, employees);
  renderPage("employees");
}

function deleteEmployee(id) {
  if (!confirm("Delete this employee?")) return;

  saveData(
    STORAGE.employees,
    getData(STORAGE.employees).filter((item) => item.id !== id),
  );

  renderPage("employees");
}

/* ---------- ORDERS ---------- */

function nextOrderNumber() {
  const orders = getData(STORAGE.orders);
  return (
    orders.reduce((max, order) => Math.max(max, Number(order.number) || 0), 0) +
    1
  );
}

function renderOrders() {
  const orders = getData(STORAGE.orders);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Orders</h2><p>Create and manage customer orders.</p></div>
      <button class="btn btn-primary" onclick="orderForm()">
        <i class="bi bi-plus-lg"></i> New Order
      </button>
    </div>

    <div class="content-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Order</th><th>Customer</th><th>Products</th><th>Date</th><th>Total</th><th>Payment</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              orders.length
                ? orders
                    .slice()
                    .reverse()
                    .map(
                      (order) => `
              <tr>
                <td><strong>#${order.number}</strong></td>
                <td>${escapeHTML(order.customer)}</td>
                <td>${order.items.length} item(s)</td>
                <td>${formatDate(order.date)}</td>
                <td>${money(order.total)}</td>
                <td>${statusBadge(order.paymentStatus)}</td>
                <td>
                  <button class="btn btn-sm btn-outline-primary" onclick="viewOrder('${order.id}')"><i class="bi bi-eye"></i></button>
                  ${
                    order.paymentStatus !== "Paid"
                      ? `
                    <button class="btn btn-sm btn-outline-warning" onclick="orderForm('${order.id}')"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteOrder('${order.id}')"><i class="bi bi-trash"></i></button>
                  `
                      : ""
                  }
                </td>
              </tr>
            `,
                    )
                    .join("")
                : `
              <tr><td colspan="7" class="text-center">No orders found.</td></tr>
            `
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function orderForm(id = "") {
  const orders = getData(STORAGE.orders);
  const order = orders.find((item) => item.id === id);

  if (order?.paymentStatus === "Paid") {
    return notify("Paid orders cannot be edited.");
  }

  orderItems = order ? order.items.map((item) => ({ ...item })) : [];

  const customers = getData(STORAGE.customers);
  const products = getData(STORAGE.products);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>${order ? "Edit Order" : "Create New Order"}</h2><p>One order can contain multiple products.</p></div>
      <button class="btn btn-light" onclick="renderPage('orders')">Back</button>
    </div>

    <div class="content-card">

      <form id="orderForm">

        <div class="mb-4">
          <label class="form-label">Customer Name</label>
          <input list="customerOptions" id="orderCustomer" class="form-control" value="${escapeHTML(order?.customer || "")}" placeholder="Enter customer name" required>
          <datalist id="customerOptions">
            ${customers.map((customer) => `<option value="${escapeHTML(customer.name)}"></option>`).join("")}
          </datalist>
          <small class="text-muted">Letters only. Numbers are not allowed.</small>
        </div>

        <h5 class="mb-3">Order Products</h5>

        <div id="orderItemsArea"></div>

        <button type="button" class="btn btn-outline-primary mt-2" onclick="addOrderItem()">
          <i class="bi bi-plus-lg"></i> Add Product
        </button>

        <div class="order-total mt-4">
          <span>Total Amount</span>
          <span id="orderTotal">${money(0)}</span>
        </div>

        <div class="mt-4">
          <button class="btn btn-primary">Save Order</button>
          <button type="button" class="btn btn-light" onclick="renderPage('orders')">Cancel</button>
        </div>

      </form>

    </div>
  `;

  if (!orderItems.length) addOrderItem();
  else renderOrderItems();

  $("orderForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const customer = $("orderCustomer").value.trim();

    if (!validPersonName(customer)) {
      return notify("Customer name must contain letters only.");
    }

    if (!orderItems.length) return notify("Add at least one product.");

    const validItems = orderItems.filter(
      (item) => item.productId && item.quantity > 0,
    );

    if (!validItems.length) return notify("Choose a product and quantity.");

    const allProducts = getData(STORAGE.products);

    for (const item of validItems) {
      const product = allProducts.find((p) => p.id === item.productId);

      if (!product) return notify("A selected product no longer exists.");

      const oldQuantity =
        order?.items.find((i) => i.productId === item.productId)?.quantity || 0;
      const available = Number(product.stock) + oldQuantity;

      if (item.quantity > available) {
        return notify("Not enough stock for " + product.name);
      }

      item.name = product.name;
      item.price = Number(product.price);
      item.subtotal = item.price * item.quantity;
    }

    const total = validItems.reduce((sum, item) => sum + item.subtotal, 0);

    if (order) {
      const index = orders.findIndex((item) => item.id === id);
      orders[index] = {
        ...order,
        customer,
        items: validItems,
        total,
      };
    } else {
      orders.push({
        id: makeId("o"),
        number: nextOrderNumber(),
        customer,
        items: validItems,
        total,
        date: new Date().toISOString(),
        paymentStatus: "Unpaid",
      });
    }

    // Update stock by comparing old and new quantities.
    for (const product of allProducts) {
      const oldQty = order
        ? order.items
            .filter((i) => i.productId === product.id)
            .reduce((s, i) => s + i.quantity, 0)
        : 0;

      const newQty = validItems
        .filter((i) => i.productId === product.id)
        .reduce((s, i) => s + i.quantity, 0);

      product.stock = Number(product.stock) + oldQty - newQty;
    }

    saveData(STORAGE.products, allProducts);
    saveData(STORAGE.orders, orders);

    notify("Order saved successfully.");
    renderPage("orders");
  });
}

function addOrderItem() {
  orderItems.push({
    productId: "",
    quantity: 1,
  });

  renderOrderItems();
}

function renderOrderItems() {
  const products = getData(STORAGE.products);
  const area = $("orderItemsArea");

  if (!area) return;

  area.innerHTML = orderItems
    .map(
      (item, index) => `
    <div class="order-item-row">

      <div>
        <label class="form-label">Product</label>
        <select class="form-select" onchange="changeOrderProduct(${index}, this.value)">
          <option value="">Select Product</option>
          ${products
            .map(
              (product) => `
            <option value="${product.id}" ${item.productId === product.id ? "selected" : ""}>
              ${escapeHTML(product.name)} — ${money(product.price)}
            </option>
          `,
            )
            .join("")}
        </select>
      </div>

      <div>
        <label class="form-label">Quantity</label>
        <input type="number" min="1" step="1" class="form-control" value="${item.quantity}" onchange="changeOrderQuantity(${index}, this.value)">
      </div>

      <div>
        <label class="form-label">Subtotal</label>
        <div class="form-control bg-light">${money(orderItemSubtotal(item))}</div>
      </div>

      <div>
        <button type="button" class="btn btn-outline-danger" onclick="removeOrderItem(${index})">
          <i class="bi bi-trash"></i>
        </button>
      </div>

    </div>
  `,
    )
    .join("");

  updateOrderTotal();
}

function orderItemSubtotal(item) {
  const product = getData(STORAGE.products).find(
    (p) => p.id === item.productId,
  );
  return product ? Number(product.price) * Number(item.quantity) : 0;
}

function changeOrderProduct(index, productId) {
  orderItems[index].productId = productId;
  renderOrderItems();
}

function changeOrderQuantity(index, quantity) {
  const value = Number(quantity);

  if (!Number.isInteger(value) || value < 1) {
    return notify("Quantity must be at least 1.");
  }

  orderItems[index].quantity = value;
  renderOrderItems();
}

function removeOrderItem(index) {
  orderItems.splice(index, 1);
  renderOrderItems();
}

function updateOrderTotal() {
  const total = orderItems.reduce(
    (sum, item) => sum + orderItemSubtotal(item),
    0,
  );
  if ($("orderTotal")) $("orderTotal").textContent = money(total);
}

function viewOrder(id) {
  const order = getData(STORAGE.orders).find((item) => item.id === id);
  if (!order) return;

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Order #${order.number}</h2><p>Customer order details.</p></div>
      <button class="btn btn-light" onclick="renderPage('orders')">Back</button>
    </div>

    <div class="content-card">
      <h5>Customer: ${escapeHTML(order.customer)}</h5>
      <p>Order Date: ${formatDate(order.date)}</p>
      <p>Payment Status: ${statusBadge(order.paymentStatus)}</p>

      <div class="table-responsive mt-4">
        <table class="table">
          <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th></tr></thead>
          <tbody>
            ${order.items
              .map(
                (item) => `
              <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${money(item.price)}</td>
                <td>${item.quantity}</td>
                <td>${money(item.subtotal)}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="order-total mt-3">
        <span>Total</span>
        <span>${money(order.total)}</span>
      </div>
    </div>
  `;
}

function deleteOrder(id) {
  const orders = getData(STORAGE.orders);
  const order = orders.find((item) => item.id === id);

  if (!order) return;

  if (order.paymentStatus === "Paid") {
    return notify("A paid order cannot be deleted.");
  }

  if (!confirm("Delete this order?")) return;

  const products = getData(STORAGE.products);

  order.items.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (product) product.stock = Number(product.stock) + Number(item.quantity);
  });

  saveData(STORAGE.products, products);
  saveData(
    STORAGE.orders,
    orders.filter((item) => item.id !== id),
  );

  renderPage("orders");
}

/* ---------- PAYMENTS ---------- */

function renderPayments() {
  const payments = getData(STORAGE.payments);
  const orders = getData(STORAGE.orders);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Payments</h2><p>Record and manage customer payments.</p></div>
    </div>

    <div class="content-card mb-4">
      <h5>Record a Payment</h5>

      <form id="paymentForm">
        <div class="row g-3">

          <div class="col-md-5">
            <label class="form-label">Select Unpaid Order</label>
            <select class="form-select" id="paymentOrder" required>
              <option value="">Choose Order</option>
              ${orders
                .filter((order) => order.paymentStatus !== "Paid")
                .map(
                  (order) => `
                <option value="${order.id}">
                  Order #${order.number} — ${escapeHTML(order.customer)} — ${money(order.total)}
                </option>
              `,
                )
                .join("")}
            </select>
          </div>

          <div class="col-md-4">
            <label class="form-label">Payment Method</label>
            <select class="form-select" id="paymentMethod" required>
              <option value="">Choose Method</option>
              <option>Cash</option>
              <option>Card</option>
              <option>Mobile Money</option>
            </select>
          </div>

          <div class="col-md-3 d-flex align-items-end">
            <button class="btn btn-primary w-100">Save Payment</button>
          </div>

        </div>
      </form>
    </div>

    <div class="content-card">
      <h5>Payment History</h5>
      <div class="table-responsive">
        <table class="table">
          <thead><tr><th>Payment ID</th><th>Order</th><th>Customer</th><th>Amount</th><th>Method</th><th>Date</th></tr></thead>
          <tbody>
            ${
              payments.length
                ? payments
                    .slice()
                    .reverse()
                    .map(
                      (payment) => `
              <tr>
                <td>${escapeHTML(payment.id)}</td>
                <td>#${payment.orderNumber}</td>
                <td>${escapeHTML(payment.customer)}</td>
                <td>${money(payment.amount)}</td>
                <td>${escapeHTML(payment.method)}</td>
                <td>${formatDate(payment.date)}</td>
              </tr>
            `,
                    )
                    .join("")
                : `<tr><td colspan="6" class="text-center">No payments recorded.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  $("paymentForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const orderId = $("paymentOrder").value;
    const method = $("paymentMethod").value;

    const allOrders = getData(STORAGE.orders);
    const order = allOrders.find((item) => item.id === orderId);

    if (!order) return notify("Please select a valid order.");

    const allPayments = getData(STORAGE.payments);

    const alreadyPaid =
      order.paymentStatus === "Paid" ||
      allPayments.some((payment) => payment.orderId === orderId);

    if (alreadyPaid) {
      return notify("This order has already been paid.");
    }

    const payment = {
      id: makeId("pay"),
      orderId: order.id,
      orderNumber: order.number,
      customer: order.customer,
      amount: order.total,
      method,
      date: new Date().toISOString(),
    };

    allPayments.push(payment);
    order.paymentStatus = "Paid";

    saveData(STORAGE.payments, allPayments);
    saveData(STORAGE.orders, allOrders);

    notify("Payment saved successfully.");
    renderPage("payments");
  });
}

/* ---------- FEEDBACK ---------- */

function renderFeedback() {
  const feedback = getData(STORAGE.feedback);
  const orders = getData(STORAGE.orders);

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Customer Feedback</h2><p>Collect customer ratings and comments.</p></div>
    </div>

    <div class="content-card mb-4">
      <h5>Submit Feedback</h5>

      <form id="feedbackForm">
        <div class="row g-3">

          <div class="col-md-6">
            <label class="form-label">Customer</label>
            <select class="form-select" id="feedbackCustomer" required>
              <option value="">Select Customer</option>
              ${orders
                .filter((order) => order.paymentStatus === "Paid")
                .map(
                  (order) => `
                <option value="${escapeHTML(order.customer)}">${escapeHTML(order.customer)} — Order #${order.number}</option>
              `,
                )
                .join("")}
            </select>
          </div>

          <div class="col-md-6">
            <label class="form-label">Rating</label>
            <select class="form-select" id="feedbackRating" required>
              <option value="">Choose Rating</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>

          <div class="col-12">
            <label class="form-label">Comment</label>
            <textarea class="form-control" id="feedbackComment" placeholder="Write customer feedback..."></textarea>
          </div>

        </div>

        <button class="btn btn-primary mt-3">Save Feedback</button>
      </form>
    </div>

    <div class="content-card">
      <h5>Feedback History</h5>
      <div class="table-responsive">
        <table class="table">
          <thead><tr><th>Customer</th><th>Rating</th><th>Comment</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            ${
              feedback.length
                ? feedback
                    .slice()
                    .reverse()
                    .map(
                      (item) => `
              <tr>
                <td>${escapeHTML(item.customer)}</td>
                <td><span class="rating-stars">${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}</span></td>
                <td>${escapeHTML(item.comment)}</td>
                <td>${formatDate(item.date)}</td>
                <td><button class="btn btn-sm btn-outline-danger" onclick="deleteFeedback('${item.id}')"><i class="bi bi-trash"></i></button></td>
              </tr>
            `,
                    )
                    .join("")
                : `<tr><td colspan="5" class="text-center">No feedback yet.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  $("feedbackForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const customer = $("feedbackCustomer").value;
    const rating = Number($("feedbackRating").value);
    const comment = $("feedbackComment").value.trim();

    if (!customer || rating < 1 || rating > 5) {
      return notify("Please select customer and rating.");
    }

    feedback.push({
      id: makeId("fb"),
      customer,
      rating,
      comment,
      date: new Date().toISOString(),
    });

    saveData(STORAGE.feedback, feedback);
    notify("Feedback saved successfully.");
    renderPage("feedback");
  });
}

function deleteFeedback(id) {
  if (!confirm("Delete this feedback?")) return;

  saveData(
    STORAGE.feedback,
    getData(STORAGE.feedback).filter((item) => item.id !== id),
  );

  renderPage("feedback");
}

/* ---------- REPORTS ---------- */

function renderReports() {
  const orders = getData(STORAGE.orders);
  const payments = getData(STORAGE.payments);
  const feedback = getData(STORAGE.feedback);

  const totalSales = payments.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );
  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "Paid",
  ).length;
  const unpaidOrders = orders.filter(
    (order) => order.paymentStatus !== "Paid",
  ).length;

  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Reports</h2><p>View and print restaurant reports.</p></div>
      <button class="btn btn-primary no-print" onclick="window.print()">
        <i class="bi bi-printer"></i> Print All Reports
      </button>
    </div>

    <div id="printReportArea">

      <h3 class="mb-3">Restaurant Management Report</h3>
      <p>Generated: ${new Date().toLocaleString()}</p>

      <div class="report-summary">

        <div class="report-box">
          <h4>${orders.length}</h4>
          <p>Total Orders</p>
        </div>

        <div class="report-box">
          <h4>${money(totalSales)}</h4>
          <p>Total Payments</p>
        </div>

        <div class="report-box">
          <h4>${paidOrders}</h4>
          <p>Paid Orders</p>
        </div>

        <div class="report-box">
          <h4>${unpaidOrders}</h4>
          <p>Unpaid Orders</p>
        </div>

        <div class="report-box">
          <h4>${feedback.length}</h4>
          <p>Feedback Entries</p>
        </div>

      </div>

      <div class="content-card">
        <h5>All Orders</h5>
        <div class="table-responsive">
          <table class="table">
            <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th></tr></thead>
            <tbody>
              ${orders
                .map(
                  (order) => `
                <tr>
                  <td>#${order.number}</td>
                  <td>${escapeHTML(order.customer)}</td>
                  <td>${formatDate(order.date)}</td>
                  <td>${money(order.total)}</td>
                  <td>${order.paymentStatus}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="content-card">
        <h5>Payment Summary</h5>
        <div class="table-responsive">
          <table class="table">
            <thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Method</th><th>Date</th></tr></thead>
            <tbody>
              ${payments
                .map(
                  (payment) => `
                <tr>
                  <td>#${payment.orderNumber}</td>
                  <td>${escapeHTML(payment.customer)}</td>
                  <td>${money(payment.amount)}</td>
                  <td>${escapeHTML(payment.method)}</td>
                  <td>${formatDate(payment.date)}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <div class="content-card no-print mt-4">
      <h5>Print One Customer Order</h5>
      <p class="text-muted">Search by order number or customer name, then print only that order.</p>

      <div class="row g-2">
        <div class="col-md-8">
          <input id="singleOrderSearch" class="form-control" placeholder="Enter order number or customer name">
        </div>
        <div class="col-md-4">
          <button class="btn btn-primary w-100" onclick="searchSingleOrder()">Search Order</button>
        </div>
      </div>

      <div id="singleOrderResult" class="mt-3"></div>
    </div>
  `;
}

function searchSingleOrder() {
  const query = $("singleOrderSearch").value.trim().toLowerCase();

  if (!query) return notify("Enter order number or customer name.");

  const orders = getData(STORAGE.orders);

  const matches = orders.filter(
    (order) =>
      String(order.number) === query ||
      order.customer.toLowerCase().includes(query),
  );

  const result = $("singleOrderResult");

  if (!matches.length) {
    result.innerHTML = `<p class="text-danger">No matching order found.</p>`;
    return;
  }

  result.innerHTML = matches
    .map(
      (order) => `
    <div class="single-order-report mb-3">

      <div class="d-flex justify-content-between flex-wrap gap-2">
        <div>
          <h5>Order #${order.number}</h5>
          <p class="mb-1"><strong>Customer:</strong> ${escapeHTML(order.customer)}</p>
          <p class="mb-1"><strong>Date:</strong> ${formatDate(order.date)}</p>
          <p><strong>Payment:</strong> ${escapeHTML(order.paymentStatus)}</p>
        </div>

        <button class="btn btn-primary no-print" onclick="printSingleOrder('${order.id}')">
          <i class="bi bi-printer"></i> Print This Order
        </button>
      </div>

      <div class="table-responsive mt-3">
        <table class="table">
          <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th></tr></thead>
          <tbody>
            ${order.items
              .map(
                (item) => `
              <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${money(item.price)}</td>
                <td>${item.quantity}</td>
                <td>${money(item.subtotal)}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <h5 class="text-end mt-3">Total: ${money(order.total)}</h5>

    </div>
  `,
    )
    .join("");
}

function printSingleOrder(id) {
  const order = getData(STORAGE.orders).find((item) => item.id === id);
  if (!order) return;

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    return notify("Please allow pop-ups to print this report.");
  }

  printWindow.document.write(`
    <!doctype html>
    <html>
    <head>
      <title>Order ${order.number} Report</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 30px; color: #222; }
        h1 { text-align: center; }
        .info { margin: 25px 0; line-height: 1.8; }
        table { width: 100%; border-collapse: collapse; margin-top: 25px; }
        th, td { border: 1px solid #ccc; padding: 12px; text-align: left; }
        th { background: #f2f2f2; }
        .total { text-align: right; margin-top: 25px; }
        .footer { text-align: center; margin-top: 50px; color: #777; }
      </style>
    </head>
    <body>
      <h1>Restaurant Order Report</h1>

      <div class="info">
        <strong>Order Number:</strong> ${order.number}<br>
        <strong>Customer:</strong> ${escapeHTML(order.customer)}<br>
        <strong>Date:</strong> ${formatDate(order.date)}<br>
        <strong>Payment Status:</strong> ${escapeHTML(order.paymentStatus)}
      </div>

      <table>
        <thead>
          <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th></tr>
        </thead>
        <tbody>
          ${order.items
            .map(
              (item) => `
            <tr>
              <td>${escapeHTML(item.name)}</td>
              <td>${money(item.price)}</td>
              <td>${item.quantity}</td>
              <td>${money(item.subtotal)}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>

      <h2 class="total">Total: ${money(order.total)}</h2>

      <div class="footer">Thank you for choosing our restaurant.</div>

      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);

  printWindow.document.close();
}

/* ---------- SETTINGS ---------- */

function renderSettings() {
  pageContent().innerHTML = `
    <div class="page-heading">
      <div><h2>Settings</h2><p>Restaurant system information.</p></div>
    </div>

    <div class="content-card">
      <h5>System Information</h5>
      <p><strong>Application:</strong> Restaurant Management System</p>
      <p><strong>Technology:</strong> HTML, CSS, JavaScript, Bootstrap</p>
      <p><strong>Storage:</strong> Browser LocalStorage</p>
      <p><strong>Logged in user:</strong> ${escapeHTML(currentUser?.name || "Administrator")}</p>
    </div>

    <div class="content-card">
      <h5>Data Management</h5>
      <p class="text-muted">This action removes all restaurant data from this browser.</p>
      <button class="btn btn-danger" onclick="resetSystem()">Reset All System Data</button>
    </div>
  `;
}

function resetSystem() {
  if (
    !confirm(
      "This will permanently delete all restaurant data in this browser. Continue?",
    )
  )
    return;

  Object.values(STORAGE).forEach((key) => localStorage.removeItem(key));

  initializeData();

  notify("System data has been reset.");
  renderPage("dashboard");
}

/* ---------- INITIALIZATION ---------- */

function initializeApp() {
  initializeData();

  $("loginForm").addEventListener("submit", login);
  $("logoutBtn").addEventListener("click", logout);

  document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
    link.addEventListener("click", navigate);
  });

  $("menuToggle").addEventListener("click", () => {
    $("sidebar").classList.toggle("show");
  });

  const savedUser = sessionStorage.getItem("restaurant_logged_in");

  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
      showDashboard();
    } catch {
      sessionStorage.removeItem("restaurant_logged_in");
      showLogin();
    }
  } else {
    showLogin();
  }
}

document.addEventListener("DOMContentLoaded", initializeApp);
