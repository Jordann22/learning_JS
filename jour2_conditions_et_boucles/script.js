// On défini une variable avec let
let score=12;

if(score===20){ //si cette condition est respectée alors :
    console.log("Bravo, vous avez la meilleure note !");
}
else if(score>=10){ //sinon si cette condition est respectée alors :
    console.log("Vous avez plus de la moyenne, bien joué !");
}
else{ //autrement :
    console.log("Vous avez moins de la moyenne, travaillez un peu plus !");
}



const PileOuFace = Math.random() <0.5 ? "Pile" : "Face"; //On défini la fonction PileOuFace qui génère un nombre aléatoire entre 0 et 1, si celui ci est inferieur à 0.5 alors on retourne "Pile", sinon on retourne "Face"  (condition ? valeurSiVrai : valeurSiFausse)

//Si PileOuFace est égal à "Pile"
if (PileOuFace === "Pile"){
    console.log("C'est Pile");
}
else{ // sinon
    console.log("C'est Face");
}



let couleur = "rouge"; // On défini une variable couleur avec la valeur "rouge"

switch(couleur) { // Switch pour eviter plusieurs if else
  case "rouge": // Dans le cas ou on a "rouge"
    console.log("Stop !");
    break;
  case "vert": // Dans le cas ou on a "vert"
    console.log("Go !");
    break;
  case "orange": // Dans le cas ou on a "orange"    
    console.log("Attention !");
    break;
  default: // Si on à n'importe quel autre couleur
    console.log("Couleur inconnue");
}



for (let i = 1; i <= 5; i++) { // Boucle for qui s'éxécute 5 fois, en incrémentant i de 1 à chaque tour
  console.log("Tour n°" + i);
}

let vies=5; // On défini une variable vies avec la valeur 5
while(vies>0){ // Tant que vies est supérieur à 0
    console.log("Il vous reste " + vies + " vies.");
    vies--; // On décrémente vies de 1
}

// i ++ est l'équivalent de i = i + 1
// i -- est l'équivalent de i = i - 1
// i += n est l'équivalent de i = i + n
// i -= n est l'équivalent de i = i - n
// i *= n est l'équivalent de i = i * n
// i /= n est l'équivalent de i = i / n


// TEST 
// Exercice Mini Jeu Nombre Mystère avec plusieurs essais 

// Bonus : 
// 1. Ajouter un système de score selon les essais restants           X
// 2. Message perso selon le nb de vies restantes                     OK
// 3. Option rejouer                                                  X

const NombreMystere = Math.floor(Math.random()*10) +1; //On défini nombre mystère, aléatoire entre 0 et 1 puis multiplié par 10 et arrondis à l'unité du dessous
let energy = 3; // 3vies
let devine = false; // deviné est sur non de base

while(energy > 0 && !devine) { //tant que le nombre de vies et >0 et que le chiffre n'est pas trouvé
  let essais = Number(prompt("Devine le nombre mystère entre 1 et 10, tu as " + energy + " vies. Bon courage ! Tu penses à :")); // on défini essai, en lui demandant d'afficher un pop-up

  if(essais === NombreMystere) { // Si l'essai corresponds au nombre mystère alors 
    console.log("Bien Joué tu as trouvé le Nombre Mystère, c'était bien : " + NombreMystere + ". Il te réstait " + energy + " vies.")
    devine = true // on passe devine sur oui et le programme s'arrete 
  } else { //sinon
    energy --; // on baisse la vie de 1
    if(essais < NombreMystere) { // si le chiffre donné lors de l'essai est inferieur au nombre mystère
      console.log("C'est plus"); 
    } else { // sinon
      console.log("C'est moins");
    }
    switch(energy) { // BONUS 2 : selon le nombre de vies restantes, on affiche un message différent
      case 3:
        console.log("Tu as 3 vies, courage !")
      case 2:
        console.log("Attention, il te reste que 2 vies !");
        break;
      case 1:
        console.log("Dernière chance, il te reste 1 vie !");
        break;
      case 0:
        console.log("Plus de vies restantes !");
        break;
    }
  }
}
if(!devine) { // Si le chiffre n'est pas trouvé en 3 essais, devine reste sur non et affiche le message de game over
  console.log("GAME OVER, le Nombre Mystère était " + NombreMystere + ".");
}    
