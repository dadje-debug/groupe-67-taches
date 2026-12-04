const champTache = document.getElementById("nouvelle-tache");
const boutonAjouter = document.getElementById("btn-ajouter");
const listeTaches = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");

function mettreAJourCompteur() {
  const tachesNonTerminees = listeTaches.querySelectorAll("li:not(.terminee)");
  compteur.textContent = tachesNonTerminees.length + " tache(s) restante(s)";
}

function ajouterTache() {
  const texte = champTache.value.trim();
  if (texte === "") {
    return;
  }

  const elementLi = document.createElement("li");
  elementLi.textContent = texte;

  elementLi.addEventListener("click", function () {
    elementLi.classList.toggle("terminee");
    mettreAJourCompteur();
  });

  listeTaches.appendChild(elementLi);
  champTache.value = "";
  mettreAJourCompteur();
}

boutonAjouter.addEventListener("click", ajouterTache);
champTache.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    ajouterTache();
  }
});