
const btnComecar = document.getElementById("btnComecar");
const btnServicos = document.getElementById("btnServicos");

btnComecar.addEventListener("click", () => {

    alert("Sistema iniciando...");

});

btnServicos.addEventListener("click", () => {

    window.location.href = "servicos.html";

});
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach((el) => observer.observe(el));