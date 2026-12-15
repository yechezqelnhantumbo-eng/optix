
// =========================================================
// SYNTHXCONNECT | MAIN JAVASCRIPT
// Version: 2.1
// Corporate Website
// =========================================================

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // 1. CONFIRMAÇÃO DE CARREGAMENTO
    console.log("SynthxConnect: website carregado com sucesso.");

    // 2. ACTUALIZAÇÃO AUTOMÁTICA DO ANO
    const currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // 3. IDENTIFICAÇÃO AUTOMÁTICA DA PÁGINA ACTIVA
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks = document.querySelectorAll(".main-nav a");

    navigationLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (!linkPage) {
            return;
        }

        const normalizedLink = linkPage.split("#")[0];

        if (normalizedLink === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

    });

    // 4. PREVENÇÃO DE ENVIO DE FORMULÁRIOS INCOMPLETOS
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            if (!form.checkValidity()) {
                event.preventDefault();
                form.reportValidity();
            }

        });

    });

});
