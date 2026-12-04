const plats = [
    {
        nom: "Attiéké-poisson",
        categorie: "poisson",
        description: "Un classique ivoirien servi avec du poisson frais.",
        prix: 3500,
        image: "image/garba.jpg",
        alt: "Attiéké garba avec poisson"
    },
    {
        nom: "Alloco",
        categorie: "accompagnement",
        description: "Bananes plantains dorées et savoureuses.",
        prix: 2000,
        image: "image/bananes.jpg",
        alt: "Alloco, bananes plantains frites"
    },
    {
        nom: "Kedjenou",
        categorie: "viande",
        description: "Poulet mijoté traditionnel riche en saveurs.",
        prix: 4500,
        image: "image/kédjénou de poulet.jpg",
        alt: "Poulet kédjénou"
    },
    {
        nom: "Attiéké poisson braisé",
        categorie: "poisson",
        description: "Poisson braisé accompagné d'attieké.",
        prix: 2500,
        image: "image/poisson braisé.jpg",
        alt: "Poisson braisé"
    },
    {
        nom: "Attiéké poisson frit",
        categorie: "poisson",
        description: "Attiéké accompagné de poisson frit.",
        prix: 3500,
        image: "image/apf.jpg",
        alt: "Attiéké poisson frit"
    },
    {
        nom: "Foufou",
        categorie: "accompagnement",
        description: "Un accompagnement traditionnel ivoirien.",
        prix: 4500,
        image: "image/foufou.jpg",
        alt: "Foufou"
    },
    {
        nom: "Kédjénou",
        categorie: "viande",
        description: "Un plat traditionnel mijoté.",
        prix: 4500,
        image: "image/kédjénou.jpg",
        alt: "Kédjénou"
    },
    {
        nom: "Sauce gnangnan",
        categorie: "autre",
        description: "Sauce traditionnelle à base de gnangnan.",
        prix: 5000,
        image: "image/sauce-Gnangnan.jpg",
        alt: "Sauce gnangnan"
    },
    {
        nom: "Escargots",
        categorie: "autre",
        description: "Escargots préparés à la façon du restaurant.",
        prix: 3000,
        image: "image/scargot.jpg",
        alt: "Plat d'escargots"
    },
    {
        nom: "Tchèp",
        categorie: "poisson",
        description: "Riz cuisiné accompagné de poisson.",
        prix: 4500,
        image: "image/tchèp.jpg",
        alt: "Tchèp au poisson"
    }
];

const conteneurPlats = document.querySelector(".plats");
const selectPlat = document.getElementById("platChoisi");
const numeroWhatsApp = "2250170011157";

document.getElementById("annee").textContent = new Date().getFullYear();

function afficherNotification(message, type = "succes") {
    let notification = document.querySelector(".notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.className = "notification";
        notification.setAttribute("role", "status");
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.className = "notification visible " + type;
    window.setTimeout(() => notification.classList.remove("visible"), 4000);
}

function rendrePlats(filtre = "tous") {
    const platsAffiches = filtre === "tous"
        ? plats
        : plats.filter((plat) => plat.categorie === filtre);

    conteneurPlats.innerHTML = platsAffiches.map((plat) => `
        <article class="plat">
            <img src="${plat.image}" alt="${plat.alt}" loading="lazy">
            <div class="plat-contenu">
                <h3>${plat.nom}</h3>
                <p>${plat.description}</p>
                <p class="prix">${plat.prix === null
        ? "Prix sur demande"
        : `${plat.prix.toLocaleString("fr-FR")} FCFA`}</p>
                <button type="button" class="bouton bouton-plat" data-plat="${plat.nom}">
                    Commander
                </button>
            </div>
        </article>
    `).join("");

    document.querySelectorAll(".bouton-plat").forEach((bouton) => {
        bouton.addEventListener("click", () => {
            selectPlat.value = bouton.dataset.plat;
            document.getElementById("commande").scrollIntoView({ behavior: "smooth" });
            document.getElementById("nomClient").focus({ preventScroll: true });
        });
    });
}

rendrePlats();

document.querySelectorAll(".filtre").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        document.querySelector(".filtre.actif").classList.remove("actif");
        bouton.classList.add("actif");
        rendrePlats(bouton.dataset.filtre);
    });
});

selectPlat.innerHTML = [
    '<option value="">Sélectionner un plat</option>',
    ...plats.map((plat) =>
        `<option value="${plat.nom}">${plat.nom} — ${plat.prix === null
        ? "prix sur demande"
        : `${plat.prix.toLocaleString("fr-FR")} FCFA`}</option>`
    )
].join("");

const boutonMenu = document.querySelector(".menu-mobile");
const navigateur = document.querySelector(".navigateur");

boutonMenu.addEventListener("click", () => {
    const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
    boutonMenu.setAttribute("aria-expanded", String(!ouvert));
    navigateur.classList.toggle("ouvert");
});

navigateur.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
        navigateur.classList.remove("ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
    });
});

const dateReservation = document.getElementById("dateReservation");
const aujourdHui = new Date();
const dateLocale = new Date(aujourdHui.getTime() - aujourdHui.getTimezoneOffset() * 60000);
dateReservation.min = dateLocale.toISOString().split("T")[0];

const formulaireReservation = document.getElementById("formReservation");

formulaireReservation.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nomReservation").value.trim();
    const date = dateReservation.value;
    const personnes = document.getElementById("personnes").value;

    afficherNotification(
        `Réservation préparée pour ${nom} : ${personnes}, le ${new Date(date + "T12:00").toLocaleDateString("fr-FR")}.`
    );
    formulaireReservation.reset();
});

const formulaireCommande = document.getElementById("formCommande");

formulaireCommande.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nomClient").value.trim();
    const plat = selectPlat.value;
    const quantite = document.getElementById("quantite").value;
    const adresse = document.getElementById("adresse").value.trim();
    const telephone = numeroWhatsApp.replace(/\D/g, "");

    if (!/^\d{10,15}$/.test(telephone)) {
        afficherNotification("Le numéro WhatsApp du restaurant n'est pas configuré.", "erreur");
        return;
    }

    const platSelectionne = plats.find((item) => item.nom === plat);
    const total = platSelectionne && platSelectionne.prix !== null
        ? `${(platSelectionne.prix * Number(quantite)).toLocaleString("fr-FR")} FCFA`
        : "à confirmer avec le restaurant";
    const message =
        "Bonjour, je souhaite commander chez Le Trésor du Gourmendisme.\n" +
        `Nom : ${nom}\n` +
        `Plat : ${plat}\n` +
        `Quantité : ${quantite}\n` +
        `Total estimé : ${total}\n` +
        `Lieu de livraison : ${adresse || "Non précisé"}`;

    window.open(
        "https://wa.me/" + telephone + "?text=" + encodeURIComponent(message),
        "_blank",
        "noopener"
    );
});

const observateur = new IntersectionObserver((elements) => {
    elements.forEach((element) => {
        if (element.isIntersecting) {
            element.target.classList.add("visible");
            observateur.unobserve(element.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll("section, footer").forEach((element) => {
    element.classList.add("apparition");
    observateur.observe(element);
});
