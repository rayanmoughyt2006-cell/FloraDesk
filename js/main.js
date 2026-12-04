// import data from planit.json in main.js 
import { fetchjson } from "./data.js";
let test = await fetchjson();
// import function daffichaje des statistique from util.js
import {sameprice, samestock, sametype} from "./util.js"
sameprice(test)
samestock(test)
sametype(test)

// import pour affiche les carts 

import { afichagecart } from "./ui.js";
afichagecart(test)


// import function de build fetch de meteo
import { getwheather } from "./ui.js";
getwheather()

// import function da affichage de formel d ajoute

import { dailog } from "./ui.js";
dailog();

