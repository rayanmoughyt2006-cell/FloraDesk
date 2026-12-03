export function afichagecart(object){
    const divprincepal = document.getElementById("carts")

    for(let e of object)
    {
        const div = document.createElement("div")
        div.innerHTML = `<div
            id="cart"
            class="h-[400px] w-full flex flex-col rounded-[10px] overflow-hidden">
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

           <button class="flex-1 min-w-0 px-3 h-10 rounded-lg text-white font-semibold text-sm bg-green-500 hover:bg-green-900 transition">
              Supprimer
           </button>

        </div>

            </div>
          </div>`
          divprincepal.appendChild(div)
    }
}