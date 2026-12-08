import { sameprice, samestock, sametype } from "./util.js";



export function afichagecart(object) {
  const divprincepal = document.getElementById("carts");
  divprincepal.innerHTML = "";
  for (let e of object) {
    const div = document.createElement("div");
    div.className = "everycart";
    div.innerHTML = `<div name="${e.category}"  exposition="${e.exposition}"
            id="${e.id}"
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
                <p id="prixandstock" class="text-m text-green-700 font-semibold">${e.quantity} en Stock  --------   ${e.price} DH</p>
              </div>
              ${e.quantity < 5 ?` <p class="text-red-500 font-xl">Stock critique </p> `: ""}
        <div id="cartbtn" class="flex flex-wrap gap-2 w-full mt-4">

           <button class="btnmodifier flex-1 min-w-0 px-3 h-10 rounded-lg text-white font-semibold text-sm bg-green-500 hover:bg-green-900 transition">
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
          const idofcart = e.target.closest(".cart").id
          let objettow = object.filter(ar => ar.id !== idofcart)
          console.log(objettow.length)
          sameprice(objettow)
          samestock(objettow)
          sametype(objettow)
      }
    });
  });
}

import { weather, buildweather } from "./fetch.js";

export async function getwheather() {
  const form = document.getElementById("formweather");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = document.getElementById("infrmation");
    text.classList = ""
    text.textContent = "chargement...";

    let result;
    const selctville = document.getElementById("selectville").value;
    const inpville = document.getElementById("inpville").value.trim();
    if (!selctville) {
      if (!inpville) return;
      text.classList = `text-green-200 text-xl font-semibold `
      result = await weather(inpville);
    } else {
       text.classList = `text-green-200 text-xl font-semibold `
      result = await weather(selctville);
    }
    if (!result) {
      text.textContent = "APi Error or city Not Found!";
      text.classList = ` bg-red-100 text-red-700 p-3 rounded-lg text-sm border border-red-200`;
    }
    let temp = await buildweather(result[0].latitude, result[0].longitude);
    affichweather(temp, selctville || inpville);
  });
}
// export function dailog
function affichweather(objet, nameOfcity) {
  const temp = document.getElementById("tempt");
  const informationweather = document.getElementById("infrmation");
  temp.textContent = `${objet.temperature_2m} °C`;
  informationweather.textContent = `${nameOfcity} Vent : ${objet.wind_speed_10m} Km/h  precipitation : ${
    objet.precipitation_probability
  }%`;
}
// export function dialog
export function dailog() {
  const btnajoute = document.querySelectorAll("#btnajouter");
  const dailog = document.getElementById("popup");
  const btnannuler = document.getElementById("dailoganuuler");

  btnajoute.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      dailog.showModal();
    });
  });

  btnannuler.addEventListener("click", (e) => {
    e.preventDefault();
    dailog.close();
  });
}

// sectoin de recherche

export function recherche(objet) {
  const nptvalue = document.getElementById("filtre");
  const espace = document.getElementById("carts");
  const sort = document.getElementById("filtealpha").value;
  const ctegri = document.getElementById("filtrecatgre").value;

  let arr = [];
  let text = nptvalue.value.toLowerCase().trim();

  arr = objet.filter(
    (ar) =>
      ar.scientificName.toLowerCase().includes(text) ||
      ar.name.toLowerCase().includes(text),
  );

  if (ctegri !== "all") {
    arr = arr.filter((ar) => ar.category == ctegri);
  }

  if (sort == "A-Z") {
    arr.sort((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
    );
  } else if (sort == "Z-A") {
    arr.sort((a, b) =>
      b.name.toLowerCase().localeCompare(a.name.toLowerCase()),
    );
  } else if (sort == "price-high") {
    arr.sort((a, b) => b.price - a.price);
  } else if (sort == "price-low") {
    arr.sort((a, b) => a.price - b.price);
  } else if (sort == "stock-low") {
    arr.sort((a, b) => b.quantity - a.quantity);
  } else if (sort == "stock-high") {
    arr.sort((a, b) => a.quantity - b.quantity);
  }

  console.log(arr);

  afichagecart(arr);

  if (arr.length === 0) {
    espace.innerHTML =
      "<p>Il n'y pas d'plant correspondant au nom que vous demandez</p>";
  }
}
/// function d ajoute
export function ajoutecart(objet) {
  const form = document.getElementById("formelajuote");
  const dailog = document.getElementById("popup");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let arr = {};

    const ajtname = document.getElementById("popupname").value;
    const ajtnamesenceis = document.getElementById("popupnamesenceis").value;
    const ajtcatg = document.getElementById("category").value;
    const ajtexpositoin = document.getElementById("exposition").value;
    const ajtquentity = document.getElementById("Quantite").value;
    const ajtprix = document.getElementById("Prixuntaire").value;
    const ajturl =
      document.getElementById("URL").value ||
      "https://images.unsplash.com/photo-1591989331039-f645c3d7888c?ixlib=...&w=1080&q=80";

    if (
      !ajtname ||
      !ajtnamesenceis ||
      !ajtcatg ||
      !ajtexpositoin ||
      !ajtquentity ||
      !ajtprix
    ) {
      return;
    }

    if (!/^[a-zA-ZÀ-ÿ' -]{2,60}$/.test(ajtname)) {
      alert("Nom invalide");
      return;
    }
    if (!/^$|^[a-zA-Z -]{3,60}$/.test(ajtnamesenceis)) {
      alert("Catégorie invalide");
      return;
    }
    if (!/^$|^[a-zA-Z -]{3,60}$/.test(ajtexpositoin)) {
      alert("Exposition invalide");
      return;
    }
    if (!/^[0-9]+$/.test(ajtquentity)) {
      alert("Quantité invalide");
      return;
    }
    if (!/^[0-9]+(.[0-9]{1,2})?$/.test(ajtprix)) {
      alert("Prix invalide");
      return;
    }
    if (!/^$|^https?:\/\/.+$/i.test(ajturl)) {
      alert("URL image invalide");
      return;
    }

    arr.name = ajtname;
    arr.scientificName = ajtnamesenceis;
    arr.category = ajtcatg;
    arr.exposition = ajtexpositoin;
    arr.quantity = ajtquentity;
    arr.price = ajtprix;
    arr.image = ajturl;
    objet.push(arr);
    afichagecart(objet);
    Modifier(objet);
    sameprice(objet)
    samestock(objet)
    sametype(objet)
    dailog.close();
    form.reset();
  });
}

// fucntion d modeification

export function Modifier(objet) {
  const modifier = document.querySelectorAll(".btnmodifier");
  const popup = document.getElementById("popupmodifeir");

  modifier.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const cart = btn.closest(".cart");
      const name = cart.querySelectorAll("p")[0].innerText;
      const data = objet.find((ar) => ar.name === name);
      if (!data) return;

      document.getElementById("mpopupname").value = data.name;
      document.getElementById("mpopupnamesenceis").value =
        cart.querySelectorAll("p")[1].innerText;
      document.getElementById("mcategory").value = data.category;
      document.getElementById("mexposition").value = data.exposition;
      const values = cart.querySelectorAll("p")[2].textContent.match(/\d+/g);
      document.getElementById("mQuantite").value = values[0];
      document.getElementById("mPrixuntaire").value = values[1];
      document.getElementById("mURL").value = cart.querySelector("img").src;


      popup.showModal();


      const form = popup.querySelector("form");

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const newName = document.getElementById("mpopupname").value;
        const newDescription =document.getElementById("mpopupnamesenceis").value;
        const newCategory = document.getElementById("mcategory").value;
        const newExposition = document.getElementById("mexposition").value;
        const newQuantity = document.getElementById("mQuantite").value;
        const newPrice = document.getElementById("mPrixuntaire").value;
        const newURL = document.getElementById("mURL").value;



        if (!/^[a-zA-ZÀ-ÿ' -]{2,60}$/.test(newName)) {
      alert("Nom invalide");
      return;
    }
    if (!/^$|^[a-zA-Z -]{3,60}$/.test(newDescription)) {
      alert("Catégorie invalide");
      return;
    }
    if (!/^$|^[a-zA-Z -]{3,60}$/.test(newExposition)) {
      alert("Exposition invalide");
      return;
    }
    if (!/^[0-9]+$/.test(newQuantity)) {
      alert("Quantité invalide");
      return;
    }
    if (!/^[1-9]+(.[0-9]{1,2})?$/.test(newPrice)) {
      alert("Prix invalide");
      return;
    }
    if (!/^$|^https?:\/\/.+$/i.test(newURL)) {
      alert("URL image invalide");
      return;
    }

        cart.querySelectorAll("p")[0].innerText = newName;
        cart.querySelectorAll("p")[1].innerText = newDescription;
        cart.querySelectorAll("p")[2].innerText =
          `${newQuantity} en Stock : ${newPrice} DH`;
        cart.querySelector("img").src = newURL;

        popup.close();


      });
    });
  });
}

export function bigtesty() {
  const btnhume = document.getElementById("burger");
  const navbar = document.getElementById("ulnav");
  btnhume.addEventListener("click", () => {
    navbar.classList.toggle("hidden");
    navbar.classList.toggle("flex");
    navbar.classList.toggle("flex-col");
    navbar.classList.toggle("absolute");
    navbar.classList.toggle("top-20");
    navbar.classList.toggle("right-0");
    navbar.classList.toggle("w-full");
    navbar.classList.toggle("bg-gray-900");
    navbar.classList.toggle("p-6");
    navbar.classList.toggle("gap-6");
    navbar.classList.toggle("z-50");
  });
}
