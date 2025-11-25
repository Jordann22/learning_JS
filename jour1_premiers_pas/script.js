//Le texte vas s'afficher en console (F12 pour ouvrir la console)
console.log("Bienvenue dans ta première session JavaScript, Jordan !");

let prenom = "Jordan"; //let pour définir une variable qui peut changer
const age = 21; //const pour définir une variable qui ne changera pas
var humeur = "motivé d'apprendre"; //var est l'ancienne façon de définir une variable, on l'utilise plus trop

console.log("Bonjour, je suis " + prenom + ", j'ai " + age + " ans et aujourd'hui je me sent " + humeur + " ! Je vais y arriver je le sais !");

//On peut modifier la valeur de let en appelant le nom de la variable défini juste derrière comme ici prénom
prenom = "Jean";

console.log("Maintenant je m'appelle " + prenom + " !");

// On a differents type de données en JS
let pseudo = "Gro'Jo"; //String (Texte)
let pv = 6827; //Number (nombre)
let HardMode = true; //Boolean (True ou False)
let mana; //undefined pour non défini

console.log("Bonjour, je suis " + pseudo + ", de la compté de Bagé-le-Chatel");
console.log("PV réstant : " + pv);
console.log("Si je joue en Hardcore ? " + HardMode);
console.log("Mana réstant : " + mana + "... Oupsiii je joue pas magie"); //undefined

console.log(typeof pseudo); //typeof pour savoir le type de donnée
console.log(typeof pv); //typeof pour savoir le type de donnée
console.log(typeof HardMode); //typeof pour savoir le type de donnée
console.log(typeof mana); //typeof pour savoir le type de donnée

// MINI JEU N°1
// Jeu du Nombre Mystère

const NombreMystère = Math.floor(Math.random() * 10) + 1; 
//Math.floor sert à arrondir à la valeur du dessous (3.14 -> 3) 
//Math Random donne un nombre décimal entre 0 inclus et 1 exclu, c'est pourquoi ici on le mult. par 10 
//On a donc un chiffre entre 0 et 0.9999... qu'on mult. par 10 donc à un nombre entre 0 et 9.999.. et comme on l'arrondis en dessous avec Math.Floor, on à entre 0 et 9 d'ou le +1 
const essai = prompt("Devinez le nombre mystère pour gagner, il se situe entre 1 et 10 :");
//prompt ouvre une fenetre pop-up avec un message, un "formulaire" ici

if (Number(essai) === NombreMystère) { //3 égal pour égalité strict pas comme en python, en JS 2 égal marche aussi mais il transpose les type par exemple on pourrait avoir console.log( 5 == "5" ); Et ça renvérrai TRUE 
    console.log("Bien joué, tu as trouvé le Nombre Mystère, c'était bien " + NombreMystère + " ! On rejoue ? Pour ça appui sur F5 !");
} else {
    console.log("Raté, le Nombre Mystère était : " + NombreMystère + "... Tu veux réessayer ? (Appuie sur F5)");
}