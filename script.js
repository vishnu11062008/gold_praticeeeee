// CUSTOMISE THESE DETAILS BEFORE PUBLISHING
const SHOP_EMAIL = "yourshop@email.com"; // Replace with your shop email
const WHATSAPP_NUMBER = ""; // Add country code + number, digits only. Example: 919876543210

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

document.querySelectorAll(".enquire").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector('select[name="interest"]');
    if (select) select.value = link.dataset.product;
  });
});

const whatsappLink = document.getElementById("whatsappLink");
if (WHATSAPP_NUMBER) {
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to enquire about your jewellery collection.")}`;
} else {
  whatsappLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js before using this button.");
  });
}

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = "Jewellery enquiry from " + data.get("name");
  const body = `Name: ${data.get("name")}\\nPhone: ${data.get("phone")}\\nInterest: ${data.get("interest")}\\nMessage: ${data.get("message")}`;
  if (!SHOP_EMAIL || SHOP_EMAIL === "yourshop@email.com") {
    document.getElementById("formNote").textContent = "Please add your shop email in script.js to receive enquiries. Your entered details are: " + body.replaceAll("\\n", " | ");
    return;
  }
  window.location.href = `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});