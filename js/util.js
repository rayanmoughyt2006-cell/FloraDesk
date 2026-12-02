
export function sameprice(objet) {
    let total = null
    const totalprix = document.getElementById("totalvalue")
    let temp = objet.filter(ar => ar.quantity > 0)
    let temp2 = temp.map(ar => ar.price * ar.quantity)
    for (let i = 0; i < temp2.length; i++) {
        total += temp2[i]
    }
    const p = document.createElement("p");
    const p2 = document.createElement("p");
    p.classList = "text-green-200 text-3xl font-serif p-[10px]"
    p.textContent = `Valeur totale`
    p2.textContent = `${total} DH`
    p2.classList = " text-green-300 text-3xl font-serif p-[10px]"
    totalprix.append(p, p2)
    
}

export function samestock(objet) {
    let total = null
    const totalstock = document.getElementById("totalStock")
    for (let i = 0; i < objet.length; i++) {
        total += objet[i].quantity;
    }
    const p = document.createElement("p")
    const p2 = document.createElement("p")

    p.textContent = `Unités en stock`
    p.classList = "text-green-200 text-3xl font-serif p-[10px]"
    p2.textContent = total;
    p2.classList = "text-green-200 text-3xl font-serif p-[10px]"
    totalstock.append(p, p2);
}

export function sametype(objet) {
    const totaltype = document.getElementById("totaltype");
    const p = document.createElement("p")
    const p2 = document.createElement("p")
    p.textContent = " Références "
    p.classList = "text-green-100 text-3xl font-serif p-[10px]"
    p2.textContent = objet.length
    p2.classList = "text-green-100 text-3xl font-serif p-[10px]"
    totaltype.append(p, p2)

    
}