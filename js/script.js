// ---------- A. Kërkimi sipas titullit (aktivitetet.html) ----------
const kerkimi = document.getElementById("kerkimi");
const shfaqTeGjitha = document.getElementById("shfaqTeGjitha");
const mesazhiKerkimit = document.getElementById("mesazhiKerkimit");
const kartelat = document.querySelectorAll(".card");

function kerkoAktivitete() {
    const teksti = kerkimi.value.trim().toLowerCase();
    let numriRezultateve = 0;

    for (let i = 0; i < kartelat.length; i++) {
        const titulli = kartelat[i].querySelector("h3").textContent.toLowerCase();

        if (titulli.includes(teksti)) {
            kartelat[i].style.display = "flex";
            numriRezultateve++;
        } else {
            kartelat[i].style.display = "none";
        }
    }

    // Mesazhi shfaqet vetëm kur nuk ka asnjë rezultat
    if (numriRezultateve === 0) {
        mesazhiKerkimit.style.display = "block";
    } else {
        mesazhiKerkimit.style.display = "none";
    }
}

if (kerkimi) {
    kerkimi.addEventListener("input", kerkoAktivitete);

    shfaqTeGjitha.addEventListener("click", function () {
        kerkimi.value = "";
        kerkoAktivitete();
    });
}


// ---------- B. Formulari interaktiv (regjistrimi.html) ----------
const formulari = document.getElementById("formulari");
const gabimet = document.getElementById("gabimet");
const konfirmimi = document.getElementById("konfirmimi");
const permbledhja = document.getElementById("permbledhja");

if (formulari) {
    formulari.addEventListener("submit", function (event) {
        event.preventDefault(); // ndalon dërgimin real të formularit

        const emri = document.getElementById("emri").value.trim();
        const email = document.getElementById("email").value.trim();
        const aktiviteti = document.getElementById("aktiviteti").value;
        const viti = document.getElementById("viti").value;

        // Kontrolli shtesë: emri të ketë të paktën 3 karaktere pas trim()
        if (emri.length < 3) {
            gabimet.textContent = "Emri duhet të ketë të paktën 3 karaktere (pa hapësirat në fillim dhe në fund).";
            gabimet.style.display = "block";
            konfirmimi.style.display = "none";
            return;
        }

        // Të dhënat janë të sakta: shfaqim përmbledhjen në faqe
        gabimet.style.display = "none";
        permbledhja.textContent = emri + " (" + email + "), viti " + viti +
            ", u regjistrua për: " + aktiviteti + ".";
        konfirmimi.style.display = "block";

        formulari.reset();
    });
}


// ---------- C. Lista e të preferuarave (aktivitetet.html) ----------
const listaPreferuar = document.getElementById("listaPreferuar");
const numeruesi = document.getElementById("numeruesi");
const listaBosh = document.getElementById("listaBosh");
const butonatShto = document.querySelectorAll(".btn-add");

function perditesoNumeruesin() {
    const numri = listaPreferuar.children.length;
    numeruesi.textContent = numri;

    if (numri === 0) {
        listaBosh.style.display = "block";
    } else {
        listaBosh.style.display = "none";
    }
}

function shtoNeListe(butoni) {
    const kartela = butoni.parentElement;
    const titulli = kartela.querySelector("h3").textContent;

    const elementi = document.createElement("li");

    const emertimi = document.createElement("span");
    emertimi.textContent = titulli;

    const butoniHiq = document.createElement("button");
    butoniHiq.type = "button";
    butoniHiq.className = "btn btn-small btn-remove";
    butoniHiq.textContent = "Hiq";

    // Heqja e aktivitetit nga lista
    butoniHiq.addEventListener("click", function () {
        elementi.remove();
        butoni.disabled = false;
        butoni.textContent = "Shto në listë";
        perditesoNumeruesin();
    });

    elementi.appendChild(emertimi);
    elementi.appendChild(butoniHiq);
    listaPreferuar.appendChild(elementi);

    // I njëjti aktivitet nuk mund të shtohet dy herë
    butoni.disabled = true;
    butoni.textContent = "Në listë";
    perditesoNumeruesin();
}

if (listaPreferuar) {
    for (let i = 0; i < butonatShto.length; i++) {
        butonatShto[i].addEventListener("click", function () {
            shtoNeListe(butonatShto[i]);
        });
    }

    perditesoNumeruesin();
}
