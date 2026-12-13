
const formulaire = document.querySelector("#formulaire");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreurpassword");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");
const MOT_DE_PASSE = "javascript2026";

const longueurValide = password => password.length >= 8;
password.addEventListener("input", function() {
    if(password.value.length < 8){
        erreurPassword.textContent = "le mot de passe doit contenir au moins de 8 caracteres"
        erreurPassword.style.color = "red";
    } else {
        erreurPassword.textContent = ""
        erreurPassword.style.color = "black";
    }
});
function verifiersaisie(username, password) {
    if (!username || !password) {
        throw new Error("Tous les champs sont obligatoires.");
    }
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Tous les champs sont obligatoires.");
    }
    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}
function verifierconnexion(username,password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === MOT_DE_PASSE) {
                resolve("Connexion réussie");
            } else {
                reject("Mot de passe incorrect");
            }
        }, 1500);
    });
}
formulaire.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
        verifiersaisie(username.value,password.value);
        bouton.disabled = true;
        bouton.textContent = "Connexion en cours...";
        await verifierconnexion(username.value, password.value);
        window.location.href = `todo.html?username=${username.value}`;
    }
    catch(error){
        message.textContent = error.message;
    }
    finally {
        bouton.disabled = false ;
        bouton.textContent = "Se connecter";
    }
})
