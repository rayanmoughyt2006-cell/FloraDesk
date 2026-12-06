export function afichagecart(object) {
  const divprincepal = document.getElementById("carts");
  divprincepal.innerHTML = "";
  for (let e of object) {
    const div = document.createElement("div");
    div.className = "everycart";
    div.innerHTML = `<div
            id=""
            class="cart h-[400px] w-full flex flex-col rounded-[10px] overflow-hidden">
            <div id="img" class="h-1/2 w-full">
              <img
                src=${e.image}
                alt=""
                class="w-full h-full object-cover"/>
            </div>

            <div id="dataimg" class="bg-green-400  w-full h-1/2 p-3">

              <div class="flex flex-col gap-[7px]">
                <p id="nomplant" class="text-xl text-green-800 font-bold">${e.name}</p>
                <p id="namscient" class="text-base  text-green-800 font-semibold">${e.scientificName}</p>
                <p id="prixandstock" class="text-m text-green-700 font-semibold">${e.quantity} en Stock : ${e.price} DH</p>
              </div>

        <div id="cartbtn" class="flex flex-wrap gap-2 w-full mt-4">

           <button class="flex-1 min-w-0 px-3 h-10 rounded-lg text-white font-semibold text-sm bg-green-500 hover:bg-green-900 transition">
               Modifier
           </button>    

           <button  class="btnsupprime flex-1 min-w-0 px-3 h-10 rounded-lg text-white font-semibold text-sm bg-green-500 hover:bg-green-900 transition ">
              Supprimer
           </button>

        </div>

            </div>
          </div>`;
    divprincepal.appendChild(div);
  }

  const buttons = document.querySelectorAll(".btnsupprime");
  buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
      {
        if (
          confirm(
            "Cette carte sera effacee avec toutes les information relatives a cette palnte",
          )
        )
          e.target.closest(".everycart").remove();
      }
    });
  });
}

import { weather, buildweather } from "./fetch.js";

export async function getwheather() {
  const form = document.getElementById("formweather");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let result;
    const selctville = document.getElementById("selectville").value;
    const inpville = document.getElementById("inpville").value.trim();
    if (!selctville) {
      if (!inpville) return;
      result = await weather(inpville);
    } else {
      result = await weather(selctville);
    }
    let temp = await buildweather(result[0].latitude, result[0].longitude);

    affichweather(temp, selctville || inpville);
  });
}

function affichweather(objet, nameOfcity) {
  const temp = document.getElementById("tempt");
  const informationweather = document.getElementById("infrmation");
  temp.textContent = `${objet.temperature_2m} °C`;
  informationweather.textContent = `${nameOfcity} Vent : ${objet.wind_speed_10m} Km/h  precipitation : ${objet.precipitation_probability
}%`;
}

export function dailog() {
  const btnajoute = document.querySelectorAll("#btnajouter");
  const dailog = document.getElementById("popup");
  const btnannuler = document.getElementById("dailoganuuler")


  btnajoute.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      dailog.showModal();
    });
  });

  btnannuler.addEventListener("click", (e)=>{
    e.preventDefault()
    dailog.close();
    })
}


// sectoin de recherche

export function recherche(objet) {
  const nptvalue = document.getElementById("filtre");
  const espace = document.getElementById("carts");
  const sort = document.getElementById("filtealpha").value
  const ctegri = document.getElementById("filtrecatgre").value;

  let arr = [];
  let text = nptvalue.value.toLowerCase().trim();

  arr = objet.filter(
    ar =>
      ar.scientificName.toLowerCase().includes(text) ||
      ar.name.toLowerCase().includes(text)
  );


  if (ctegri !== "all") {
    arr = arr.filter(ar => ar.category == ctegri);
  }


  if(sort == "A-Z"){arr.sort((a,b)=> a.name.toLowerCase().localeCompare(b.name.toLowerCase()))}
  else if(sort == "Z-A"){arr.sort((a,b)=> b.name.toLowerCase().localeCompare(a.name.toLowerCase()))}
  else if(sort == "price-high"){arr.sort((a,b)=> b.price - a.price)}
  else if(sort == "price-low"){arr.sort((a,b)=> a.price - b.price)}
  else if(sort == "stock-low"){arr.sort((a,b)=> b.quantity - a.quantity)}
  else if(sort == "stock-high"){arr.sort((a,b)=> a.quantity - b.quantity)}


console.log(arr)

  afichagecart(arr);

  if (arr.length === 0) {
    espace.innerHTML =
      "<p>Il n'y pas d'plant correspondant au nom que vous demandez</p>";
  }
}

export function ajoutecart(objet) {
  const form = document.getElementById("formelajuote");
  const dailog = document.getElementById("popup");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    console.log(true);
    let arr = {};

    const ajtname = document.getElementById("popupname").value;
    const ajtnamesenceis = document.getElementById("popupnamesenceis").value;
    const ajtcatg = document.getElementById("category").value;
    const ajtexpositoin = document.getElementById("exposition").value;
    const ajtquentity = document.getElementById("Quantite").value;
    const ajtprix = document.getElementById("Prixuntaire").value;
    const ajturl = document.getElementById("URL").value || "images/default-plant.jpg"

    if (
      !ajtname ||
      !ajtnamesenceis ||
      !ajtcatg ||
      !ajtexpositoin ||
      !ajtquentity ||
      !ajtprix
    ){return}
      
    arr.name = ajtname;
    arr.scientificName = ajtnamesenceis;
    arr.category = ajtcatg;
    arr.exposition = ajtexpositoin;
    arr.quantity = ajtquentity;
    arr.price = ajtprix;
    arr.image = ajturl;
    console.log(arr)
    objet.push(arr);
    afichagecart(objet);
    dailog.close();
    form.reset();
  });
  console.log(false);
}
