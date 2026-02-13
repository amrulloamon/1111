let wrapperCards = document.querySelector(".wrapper-cards");
let cartItems = document.querySelector(".cart .items");
let totalEl = document.querySelector(".cart .total");
let clearCartBtn = document.querySelector(".clear-cart");

let total = 0; // umumiy summa

function getData() {
  fetch("https://fakestoreapi.com/products?limit=15")
    .then((response) => response.json())
    .then((data) => {
      data.map((card) => {
        let div = document.createElement("div");
        div.innerHTML = `
          <img src="${card.image}" alt="${card.title}">
          <h2>${card.title.slice(0, 20)}</h2>
          <p>${card.description.slice(0, 40)}</p>
          <div>
            <p>$ ${card.price}</p>
            <button class="buy-btn">Sotib olish</button>
          </div>
        `;
        wrapperCards.append(div);

        // "Sotib olish" bosilganda
        let btn = div.querySelector(".buy-btn");
        btn.addEventListener("click", () => {
          let item = document.createElement("div");
          item.innerHTML = `
            <span>${card.title.slice(0, 15)}...</span>
            <span>$${card.price}</span>
          `;
          cartItems.append(item);

          total += card.price;
          totalEl.textContent = `Umumiy: $${total.toFixed(2)}`;
        });
      });
    })
    .catch((error) => console.log(error));
}

getData();

// Savatni tozalash
clearCartBtn.addEventListener("click", () => {
  cartItems.innerHTML = "";
  total = 0;
  totalEl.textContent = "Umumiy: $0";
});
