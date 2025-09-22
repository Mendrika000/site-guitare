let panier = [];
function ajout(nom, prix){
    let produit = panier.find(p => p.nom === nom);
    if (produit){
        produit.quantite++;
    } else {
        panier.push({nom, prix, quantite: 1});
    }
    maj();
    alert("ajout de l'article au panier réussi.");
}
function maj() {
  const liste = document.getElementById("panier");
  const total = document.getElementById("total");
  let tot = 0;

  // Effacer le contenu précédent du panier avant de le reconstruire
  liste.innerHTML = "";

  // Créer l'élément table et la ligne des titres une seule fois
  const table = document.createElement("table");
  table.border = "1px";
  const thead = document.createElement("thead");
  const trHead = document.createElement("tr");

  const thProduit = document.createElement("th");
  thProduit.textContent = "Produit";
  trHead.appendChild(thProduit);

  const thPrix = document.createElement("th");
  thPrix.textContent = "Prix";
  trHead.appendChild(thPrix);

  const thQuantite = document.createElement("th");
  thQuantite.textContent = "Quantité";
  trHead.appendChild(thQuantite);

  const thAugmenter = document.createElement("th");
  thAugmenter.textContent = "Augmenter la quantité";
  trHead.appendChild(thAugmenter);

  const thDiminuer = document.createElement("th");
  thDiminuer.textContent = "Diminuer la quantité";
  trHead.appendChild(thDiminuer);

  const thSupprimer = document.createElement("th");
  thSupprimer.textContent = "Supprimer";
  trHead.appendChild(thSupprimer);

  thead.appendChild(trHead);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  panier.forEach((produit, index) => {
      tot += produit.prix * produit.quantite;

      const trProduit = document.createElement("tr");

      const tdNom = document.createElement("td");
      tdNom.textContent = produit.nom;
      trProduit.appendChild(tdNom);

      const tdPrix = document.createElement("td");
      tdPrix.textContent = produit.prix;
      trProduit.appendChild(tdPrix);

      const tdQuantite = document.createElement("td");
      tdQuantite.textContent = produit.quantite;
      trProduit.appendChild(tdQuantite);

      const tdAugmenter = document.createElement("td");
      const augmenterBtn = document.createElement("button");
      augmenterBtn.textContent = "+";
      augmenterBtn.onclick = () => augmenter(index);
      tdAugmenter.appendChild(augmenterBtn);
      trProduit.appendChild(tdAugmenter);

      const tdDiminuer = document.createElement("td");
      const diminuerBtn = document.createElement("button");
      diminuerBtn.textContent = "-";
      diminuerBtn.classList.add("x");
      diminuerBtn.onclick = () => diminuer(index);
      tdDiminuer.appendChild(diminuerBtn);
      trProduit.appendChild(tdDiminuer);

      const tdSupprimer = document.createElement("td");
      const supprimerBtn = document.createElement("button");
      supprimerBtn.classList.add("x");
      supprimerBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
      supprimerBtn.onclick = () => supprimer(index);
      tdSupprimer.appendChild(supprimerBtn);
      trProduit.appendChild(tdSupprimer);

      tbody.appendChild(trProduit);
  });

  table.appendChild(tbody);
  liste.appendChild(table);
  total.textContent = tot;
}
function augmenter(index){
    panier[index].quantite++;
    maj();
}
function diminuer(index){
    if (panier[index].quantite > 1){
        panier[index].quantite--;
    } else {
        panier.splice(index, 1);
    }
    maj();
}
function supprimer(index){
    panier.splice(index, 1);
    maj();
}


function search() {
    const motRecherche = document.getElementById("recherche").value;
  
    if (!motRecherche) {
      alert("Veuillez saisir un mot à rechercher.");
      return;
    }
  
    supprimerSuperpositions();
  
    const regex = new RegExp(motRecherche, "gi");
    const resultats = [];
    parcourirTexte(document.body, regex, resultats);
  
    resultats.forEach((resultat) => {
      creerSuperposition(resultat);
    });
  
    if (resultats.length > 0) {
      defilerVersResultat(resultats[0]);
    }
  }
  
  function parcourirTexte(element, regex, resultats) {
    element.childNodes.forEach((noeud) => {
      if (noeud.nodeType === Node.TEXT_NODE) {
        let match;
        while ((match = regex.exec(noeud.textContent)) !== null) {
          resultats.push({
            noeud: noeud,
            debut: match.index,
            fin: match.index + match[0].length,
          });
        }
      } else if (noeud.nodeType === Node.ELEMENT_NODE) {
        parcourirTexte(noeud, regex, resultats);
      }
    });
  }
  
  function creerSuperposition(resultat) {
    const range = document.createRange();
    range.setStart(resultat.noeud, resultat.debut);
    range.setEnd(resultat.noeud, resultat.fin);
  
    const rect = range.getBoundingClientRect();
    let left = rect.left + window.scrollX;
    let top = rect.top + window.scrollY;
  
    let elementParent = resultat.noeud.parentElement;
  
    while (elementParent) {
      const parentStyle = window.getComputedStyle(elementParent);
  
      if (parentStyle.position === "fixed") {
        const parentRect = elementParent.getBoundingClientRect();
        left -= parentRect.left;
        top -= parentRect.top;
        break;
      }
  
      elementParent = elementParent.parentElement;
    }
  
    const superposition = document.createElement("div");
    superposition.style.position = "absolute";
    superposition.style.left = `${left}px`;
    superposition.style.top = `${top}px`;
    superposition.style.width = `${rect.width}px`;
    superposition.style.height = `${rect.height}px`;
    superposition.style.pointerEvents = "none";
    superposition.classList.add("superposition-recherche");
  
    document.body.appendChild(superposition);
  }
  
  function supprimerSuperpositions() {
    const superpositions = document.querySelectorAll(".superposition-recherche");
    superpositions.forEach((superposition) => {
      superposition.remove();
    });
  }
  
  function defilerVersResultat(resultat) {
    const range = document.createRange();
    range.setStart(resultat.noeud, resultat.debut);
    range.setEnd(resultat.noeud, resultat.fin);
  
    const rect = range.getBoundingClientRect();
    const positionY = rect.top + window.scrollY - window.innerHeight / 2;
  
    window.scrollTo({
      top: positionY,
      behavior: "smooth",
    });
  }

  function vider(){
    document.getElementById("recherche").value = "";
    supprimerSuperpositions();
  }

  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
  
      const targetUrl = this.getAttribute('href');
      const pageElement = document.querySelector('#page'); // Cibler l'élément avec l'ID "page"
  
      if (pageElement) {
        pageElement.classList.add('fade-out');
  
        setTimeout(() => {
          pageElement.classList.remove('fade-out');
          window.location.href = targetUrl;
        }, 500); // Assurez-vous que le délai est correct
      } else {
        window.location.href = targetUrl;
      }
    });
  });