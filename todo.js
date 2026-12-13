
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");
const bienvenue = document.querySelector("#bienvenue");
if (!username) {
    window.location.href = "login.html";
}
else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
}




let taches = [];
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const message = document.querySelector("#message");
const compteur = document.querySelector("#compteur");
let filtreActuel = "toutes";
async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");
        if (!reponse.ok) {
            throw new Error("Erreur de chargement");
        }
        taches = await reponse.json();
        afficherTaches();
    }
    catch (error) {

        message.textContent = "Impossible de charger les tâches.";
    }
    finally {
        chargement.hidden = true;
    }

}
function afficherTaches() {
    liste.innerHTML = "";
    const tachesFiltrees = taches.filter(tache => {
        if (filtreActuel === "afaire") {
            return !tache.terminee;
        }
        if (filtreActuel === "terminees") {
            return tache.terminee;
        }
        return true;
    });

    tachesFiltrees.forEach(tache => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.dataset.index = taches.indexOf(tache);
        const span = document.createElement("span");
        span.textContent = tache.texte;
        li.appendChild(checkbox);
        li.appendChild(span);
        if (tache.terminee) {
            li.classList.add("terminee");
        }
        liste.appendChild(li);
    });
    compterTaches();
}

const formTache = document.querySelector("#form-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");
formTache.addEventListener("submit", (e) => {
    e.preventDefault();
    const texte = nouvelleTache.value.trim();
    if (texte === "") {
        return;
    }
    const existe = taches.find(tache =>
        tache.texte.toUpperCase() === texte.toUpperCase()
    );
    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        return;
    }
    taches.push({
        texte: texte,
        terminee: false
    });
    nouvelleTache.value = "";
    afficherTaches();
    message.textContent = "Tâche ajoutée ✔";
    setTimeout(() => {
        message.textContent = "";
    }, 2000);
});
liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;
        taches[index].terminee = e.target.checked;
        afficherTaches();
    }
});

function compterTaches() {
    const nbTerminees = taches.reduce((total, t) => {
        if (t.terminee) {
            return total + 1;
        }
        return total;
    }, 0);
    compteur.textContent =
        `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;

}
const boutonsFiltres = document.querySelectorAll(".filtre");
boutonsFiltres.forEach(bouton => {
    bouton.addEventListener("click", () => {
        filtreActuel = bouton.dataset.filtre;
        boutonsFiltres.forEach(b => {
            b.classList.remove("actif");
        });
        bouton.classList.add("actif");
        afficherTaches();
    });

});
chargerTaches();