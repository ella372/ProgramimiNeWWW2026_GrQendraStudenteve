// QS Kosovë – JavaScript
// I njëjti skedar lidhet me të tri faqet, prandaj me "if"
// kontrollojmë nëse elementi ekziston në faqen aktuale.


// ===== A. Kërkimi sipas titullit (njoftimet.html) =====
const butoniKerko = document.querySelector("#butoniKerko");
const butoniTeGjitha = document.querySelector("#butoniTeGjitha");

if (butoniKerko) {
    butoniKerko.addEventListener("click", function () {
        const teksti = document.querySelector("#kerkimi").value.trim().toLowerCase();
        const kartelat = document.querySelectorAll(".card");
        let gjetur = 0;

        for (let kartela of kartelat) {
            const titulli = kartela.querySelector("h3").textContent.toLowerCase();
            if (titulli.includes(teksti)) {
                kartela.classList.remove("hidden");
                gjetur++;
            } else {
                kartela.classList.add("hidden");
            }
        }

        if (gjetur == 0) {
            document.querySelector("#mesazhiKerkimit").classList.remove("hidden");
        } else {
            document.querySelector("#mesazhiKerkimit").classList.add("hidden");
        }
    });

    butoniTeGjitha.addEventListener("click", function () {
        document.querySelector("#kerkimi").value = "";
        const kartelat = document.querySelectorAll(".card");
        for (let kartela of kartelat) {
            kartela.classList.remove("hidden");
        }
        document.querySelector("#mesazhiKerkimit").classList.add("hidden");
    });
}


// ===== B. Formulari interaktiv (aplikimi.html) =====
const formulari = document.querySelector("#formulari");

if (formulari) {
    formulari.addEventListener("submit", function (e) {
        e.preventDefault(); // ndalon dërgimin real

        const emri = document.querySelector("#emri").value.trim();
        const mbiemri = document.querySelector("#mbiemri").value.trim();
        const email = document.querySelector("#email").value;
        const fakulteti = document.querySelector("#fakulteti").value;
        const viti = document.querySelector("#viti").value;

        const gabimet = document.querySelector("#gabimet");
        const konfirmimi = document.querySelector("#konfirmimi");

        // Kontrolli shtesë: emri me të paktën 3 karaktere pas trim()
        if (emri.length < 3) {
            gabimet.textContent = "Emri duhet të ketë të paktën 3 karaktere.";
            gabimet.classList.remove("hidden");
            konfirmimi.classList.add("hidden");
        } else {
            gabimet.classList.add("hidden");
            document.querySelector("#permbledhja").textContent =
                emri + " " + mbiemri + " (" + email + "), fakulteti " + fakulteti + ", viti " + viti + ".";
            konfirmimi.classList.remove("hidden");
        }
    });
}


// ===== C. Llogaritësi i pagesës (index.html) =====
const butoniLlogarit = document.querySelector("#butoniLlogarit");

if (butoniLlogarit) {
    butoniLlogarit.addEventListener("click", function () {
        const cmimi = parseInt(document.querySelector("#cmimi").value);
        const muajt = parseInt(document.querySelector("#muajt").value);
        const rezultati = document.querySelector("#rezultati");

        // Kontrolli i hyrjeve
        if (isNaN(cmimi) || cmimi <= 0) {
            rezultati.textContent = "Shkruani një çmim më të madh se 0.";
        } else if (isNaN(muajt) || muajt < 1 || muajt > 12) {
            rezultati.textContent = "Numri i muajve duhet të jetë nga 1 deri në 12.";
        } else {
            const totali = cmimi * muajt;
            rezultati.textContent = "Totali: " + cmimi + " € × " + muajt + " muaj = " + totali + " €";
        }
    });
}
