// import data from planit.json in main.js 
import { fetchjson } from "./data.js";
let data = await fetchjson();
let result = [...data]
console.log(data)

// import function daffichaje des statistique from util.js
import {sameprice, samestock, sametype} from "./util.js"

sameprice(data)

samestock(data)

sametype(data)

// import pour affiche les carts 

import { afichagecart, dailog , getwheather , recherche ,ajoutecart ,  bigtesty } from "./ui.js";

afichagecart(data)

// test import function fe ajoute 

ajoutecart(data)

// import function de build fetch de meteo

getwheather()

// import function da affichage de formel d ajoute


dailog();


// import function de recherche


document.getElementById("filtre").addEventListener("input", ()=>recherche(data))
document.getElementById("filtrecatgre").addEventListener("change",()=> recherche(data))
document.getElementById("filtealpha").addEventListener("change", ()=> recherche(data))


/// export la function d modifeication

import { Modifier } from "./ui.js";
const btnmodifier = document.querySelectorAll(".btnmodifier")
btnmodifier.forEach((Element)=>{
    Element.addEventListener("click",  Modifier(data))
});
 
/// import function d affichage homemenu

 bigtesty();