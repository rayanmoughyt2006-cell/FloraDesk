// import data from planit.json in main.js 
import { fetchjson } from "./data.js";
let data = await fetchjson();
console.log(data)

// import function daffichaje des statistique from util.js
import {sameprice, samestock, sametype} from "./util.js"
sameprice(data)
samestock(data)
sametype(data)

// import pour affiche les carts 

import { afichagecart, dailog , getwheather , recherche } from "./ui.js";
afichagecart(data)


// import function de build fetch de meteo
getwheather()

// import function da affichage de formel d ajoute

dailog();

// import function de recherche

recherche(data)
