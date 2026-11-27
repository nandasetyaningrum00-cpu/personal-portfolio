// Tahun pada footer mengikuti tahun saat website dibuka.
document.getElementById("year").textContent = new Date().getFullYear();

// Tombol kembali ke bagian atas.
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Menandai menu sesuai bagian halaman yang sedang dibuka.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let current = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// Tutup menu navigasi mobile setelah salah satu menu dipilih.
const navbarMenu = document.getElementById("navbarNav");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarMenu.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
    }
  });
});
