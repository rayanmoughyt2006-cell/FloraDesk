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

              <div class="flex flex-col gap-5">
                <p id="nomplant" class="text-2xl text-green-800 font-bold">${e.name}</p>
                <p id="namscient" class="text-base  text-green-800 font-bold">${e.scientificName}</p>
                <p id="prixandstock" class="text-m text-green-700 font-semibold">${e.quantity} en Stock : ${e.price} DH</p>
              </div>


              <div id="cartbtn" class=" flex p-[2px] gap-[20px]">
                <button class="w-full h-[40px] rounded-[10px] text-red-500 font-bold border-3 border-red-500 bg-green-300">Modifier</button>
                <button class="w-full h-[40px] rounded-[10px] text-green-700 font-bold border-2 border-green-500 bg-green-300">Supprimer</button>
              </div>


            </div>
          </div>`
          divprincepal.appendChild(div)
    }
}