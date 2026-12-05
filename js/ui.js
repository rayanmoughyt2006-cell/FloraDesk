export function afichagecart(object) {
  const divprincepal = document.getElementById("carts");
  divprincepal.innerHTML = ""
  for (let e of object) {
    const div = document.createElement("div");
    div.className = "everycart"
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

  const buttons = document.querySelectorAll(".btnsupprime")
  buttons.forEach((button)=>{
    button.addEventListener('click',(e)=>{
        {
          if(confirm("Cette carte sera effacee avec toutes les information relatives a cette palnte"))
          e.target.closest(".everycart").remove()
        }
    })
  })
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
    
    affichweather(temp, (selctville || inpville))
  });
}

function affichweather(objet, nameOfcity) {
  const temp = document.getElementById("tempt");
  const informationweather = document.getElementById("infrmation");
temp.textContent = `${objet.apparent_temperature} °C`;
informationweather.textContent = `${nameOfcity} Vent : ${objet.wind_speed_10m} Km/h  precipitation : ${objet.precipitation}mm`;
}


export function dailog(){
  const btnajoute = document.querySelectorAll("#btnajouter")
  const dailog = document.getElementById("popup")

btnajoute.forEach(btn => {
   btn.addEventListener("click", (e)=>{
    e.preventDefault()
    dailog.showModal();
  })
})
}

// sectoin de recherche

 export function recherche(objet){
   const nptvalue = document.getElementById("filtre")
   const espace = document.getElementById("carts")

   nptvalue.addEventListener("input", ()=>{
     let text =  nptvalue.value.toLowerCase().trim();
   let arr  = objet.filter(ar => ar.scientificName.toLowerCase().includes(text) || ar.name.toLowerCase().includes(text) )
   afichagecart(arr)
   if(arr.length === 0){
    espace.innerHTML = "<p>Il n'y pas d'plant correspondant au nom que vous demandez</p>"
    espace.className = "flex flex-cols justify-center items-center p-[10px] gap-[10px]"
   }
   })
 }  

export function recherchecategeri(objet){
const ctegri = document.getElementById("filtrecatgre").value
let arr = []
if(ctegri == Indoor){arr = objet.filter(ar=>ar.category === "Plante d'intérieur" )}
else if(ctegri === aromatic){arr = objet.filter(ar=>ar.category === "Aromatique" )}
else if(ctegri === Fruit){arr = objet.filter(ar=>ar.category === "Arbre fruitier" )}
else if(ctegri === Succulente){arr = objet.filter(ar=>ar.category === "Succulente" )}
  else if(ctegri === fleurs){arr = objet.filter(ar=>ar.category === "Plante ornementale" )}
return arr;
}
//  inptrecherche.addEventListener("input", debounce())