export function sameprice(objet) {
  const totalprix = document.getElementById("totalvalue");
  totalprix.innerHTML = ""
  let temp = objet.filter((ar) => ar.quantity > 0);
  let total = temp.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

   const p = document.createElement("p")
  const p2 = document.createElement("p")
  p.textContent = `Valeur totale`;
  p2.textContent = `${total} DH`;
  p.classList = "text-green-200 text-3xl font-serif p-[10px]";
  p2.classList = " text-green-300 text-3xl font-serif p-[10px]";
  totalprix.append(p, p2);
}

export function samestock(objet) {
  const totalstock = document.getElementById("totalStock");
  totalstock.innerHTML = ""
  let total = objet.reduce((acc, curr) => acc + curr.quantity, 0);


  const p = document.createElement("p");
  const p2 = document.createElement("p");

  p.textContent = `Unités en stock`;
  p.classList = "text-green-200 text-3xl font-serif p-[10px]";
  p2.textContent = total;
  p2.classList = "text-green-200 text-3xl font-serif p-[10px]";
  totalstock.append(p, p2);
}

export function sametype(objet) {
  const totaltype = document.getElementById("totaltype");
  totaltype.innerHTML = ""
  const p = document.createElement("p");
  const p2 = document.createElement("p");
  let total = objet.filter((ar) => ar.quantity !== 0);
  p.textContent = " Références ";
  p.classList = "text-green-100 text-3xl font-serif p-[10px]";
  p2.textContent = total.length;
  p2.classList = "text-green-100 text-3xl font-serif p-[10px]";
  totaltype.append(p, p2);
}

