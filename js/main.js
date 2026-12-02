// import data from planit.json in main.js 
import { fetchjson } from "./data.js";
let test = await fetchjson();
// import function daffichaje des statistique from util.js
import {sameprice, samestock, sametype} from "./util.js"
sameprice(test)
samestock(test)
sametype(test)