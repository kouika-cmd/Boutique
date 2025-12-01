const prompt=require("prompt-sync")({})
let products = [
  { id: 1, name: "Casque Bluetooth", price: 49.99, stock: 10},
  { id: 2, name: "Pantalon Jeans", price: 199, stock: 8 },
  { id: 3, name: "Pull Noir", price: 149, stock: 12 },
  { id: 4, name: "Chaussures Sport", price: 299, stock: 5 },
  { id: 5, name: "Casquette", price: 49, stock: 20 },
  { id: 6, name: "Montre Classique", price: 399, stock: 7 },
  { id: 7, name: "Sac à dos", price: 179, stock: 10 }
]
let Cart=[]
function afficherProduit(){
    console.table(products)
}
function ajouterAuPanier(){
let ajouterProduit=parseInt(prompt('Ajouter au panier Id de produit: '))
let quantité=parseInt(prompt("enter la quantité :"))
let found=false //we suppose we dont find product id 
for(let counter=0;counter<products.length;counter++){
if(ajouterProduit===products[counter].id ){
    if(quantité<products[counter].stock && quantité>0){

          let produitPanier = {
                productId: products[counter].id,
                name: products[counter].name,
                quantity: Number(quantité),
                price: products[counter].price
            };
             Cart.push(produitPanier)
    console.log(products[counter].name,"Ajouté avec succes")
        }else{
             console.log("Quantité limite")
        }
     found=true;
     break;
    }
}


if(!found){
    console.log("le produit n'exist pas")
}

}

function afficherPanier(){
    if(Cart.length===0){
        console.log("Panier est vide")
    }
    else{
    let total=0
    for(let i=0;i<Cart.length;i++){
        total+=Cart[i].quantity*Cart[i].price

    }
    console.table(Cart)
    console.log("Le prix totale des produits ajoutés : ",total)
}
}

function supprimerDuPanier() {
    let idDeProduitSupprime = parseInt(prompt("Entrer ID du produit que vous souhaitez supprimer : "));

   
    let existe = Cart.some(produit => produit.productId === idDeProduitSupprime);

    if (!existe) {
        console.log("ID produit n'existe pas");
        return;
    }

   
    Cart = Cart.filter(produit => produit.productId !== idDeProduitSupprime);

    console.log("Produit supprimé avec succès !");
    console.table(Cart);
}
function passerCommande() {
    if (Cart.length === 0) {
        console.log("Panier est vide");
        return;
    }

    let totalHT = 0;

    for (let i = 0; i < Cart.length; i++) {
        totalHT += Cart[i].quantity * Cart[i].price;
    }

    let tva = totalHT * 0.20;
    let totalTTC = totalHT + tva;

    
    for (let i = 0; i < Cart.length; i++) {
        let id = Cart[i].productId;
        for (let j = 0; j < products.length; j++) {
            if (products[j].id === id) {
                products[j].stock -= Cart[i].quantity;
            }
        }
    }

    console.table(Cart);
    console.log("Total HT : ", totalHT, "DH");
    console.log("TVA (20%) : ", tva, "DH");
    console.log("Total TTC : ", totalTTC, "DH");

    Cart = [];
    console.log("Commande passée avec succès !");
}




let choix = 0;
while (choix !== 6) {
  console.log("\n===== Menu principal=====");
  console.log("1. Afficher la list des produits");
  console.log("2. Ajouter des produits au panier");
  console.log("3. Afficher les produits du panier");
  console.log("4.Supprimer un produit du panier");
  console.log("5. Passer une commande ");
  console.log("6.Quiter");
  choix = parseInt(prompt("Choisissez une option  : "));
  switch (choix) {
    case 1:
    afficherProduit() ;
      break;

    case 2:
      ajouterAuPanier ();
      break;

    case 3:
      afficherPanier();

      break;

    case 4:
      supprimerDuPanier();
      break;

    case 5:
     passerCommande() ;
      break;
    case 6:
      console.log("Merci pour votre visit ! ");
      break;
    default:
      console.log(" Choix invalide !");
      break;
  }
}

