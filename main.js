// ============================================================
// main.js — Shared utilities for Batik Nusantara Boutique
// ============================================================

// Format rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

// Load JSON data
async function loadProduk() {
  try {
    const res = await fetch("produk.json");
    if (!res.ok) throw new Error("Gagal memuat data produk");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}

// Badge color mapping
function badgeClass(badge) {
  switch (badge) {
    case "Bestseller": return "bg-amber-600 text-white";
    case "New":        return "bg-emerald-600 text-white";
    case "Limited":    return "bg-red-700 text-white";
    default:           return "";
  }
}

// Cart (simple localStorage cart)
function getCart() {
  return JSON.parse(localStorage.getItem("batik_cart") || "[]");
}

function addToCart(produk) {
  const cart = getCart();
  const existing = cart.find(i => i.id === produk.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...produk, qty: 1 });
  }
  localStorage.setItem("batik_cart", JSON.stringify(cart));
  showToast(`🛒 ${produk.nama} ditambahkan!`);
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = total;
    el.classList.toggle("hidden", total === 0);
  });
}

// Toast notification
function showToast(msg) {
  const t = document.createElement("div");
  t.className =
    "fixed bottom-6 right-6 z-50 bg-amber-800 text-amber-50 px-5 py-3 rounded-xl shadow-2xl text-sm font-medium " +
    "transform translate-y-4 opacity-0 transition-all duration-300";
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    t.classList.remove("translate-y-4", "opacity-0");
  });
  setTimeout(() => {
    t.classList.add("translate-y-4", "opacity-0");
    setTimeout(() => t.remove(), 300);
  }, 2800);
}

// Active nav link
function setActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === page) {
      link.classList.add("text-amber-400", "font-semibold");
    }
  });
}

// Mobile menu toggle
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => menu.classList.toggle("hidden"));
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  updateCartBadge();
  initMobileMenu();
});
