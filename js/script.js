
/* =====================================
   PUC CENTRO AUTOMOTIVO
   FUNCIONALIDADES
===================================== */

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

  });

  // Fechar menu ao clicar em um link

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

  // Fechar menu ao clicar fora

  document.addEventListener("click", event => {

    const clickedInsideMenu = navigation.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

      navigation.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");

    }

  });

}


// ANO AUTOMÁTICO NO RODAPÉ

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// BOTÕES DOS SERVIÇOS - WHATSAPP

const whatsappNumber = "5517996011161";

const serviceButtons = document.querySelectorAll("[data-service]");

serviceButtons.forEach(button => {

  button.addEventListener("click", () => {

    const service = button.getAttribute("data-service");

    const message =
      `Olá! Acessei o site da PUC Centro Automotivo e gostaria de informações sobre ${service}. Poderiam me ajudar?`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

});

