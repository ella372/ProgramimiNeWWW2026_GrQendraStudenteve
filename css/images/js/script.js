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
