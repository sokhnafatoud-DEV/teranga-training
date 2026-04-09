// ========================================
//   TERANGA TRAINING — Script JavaScript
// ========================================

// ===== Menu mobile =====
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Fermer le menu au clic sur un lien
menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

// ===== Formulaire → WhatsApp =====
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const tel = document.getElementById("telephone").value.trim();
  const msg = document.getElementById("message").value.trim();

  if (!nom || !tel) {
    alert("Veuillez remplir les champs obligatoires (nom et téléphone).");
    return;
  }

  const text = `Bonjour TERANGA TRAINING 👋\nNom: ${nom}\nTéléphone: ${tel}${msg ? '\nMessage: ' + msg : ''}`;
  window.open("https://wa.me/221771955267?text=" + encodeURIComponent(text), "_blank");

  document.getElementById("success").textContent = "✅ Redirection vers WhatsApp...";
  this.reset();
  setTimeout(() => {
    document.getElementById("success").textContent = "";
  }, 4000);
});