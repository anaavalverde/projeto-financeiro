const lista = document.getElementById("lista")

function adicionar() {
  const item = document.createElement("li")
  item.textContent = "Pizza - R$40"
  lista.appendChild(item)
}