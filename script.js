let overlay = document.querySelector(".popup-overlay");
let popupBox = document.querySelector(".popup-box");
let addPopupButton = document.getElementById("add-popup-button");
let cancelPopup = document.getElementById("cance-popup");

let container = document.querySelector(".container");
let addBookButton = document.getElementById("add-book");
let bookTitleInput = document.getElementById("book-title-input");
let bookAuthorInput = document.getElementById("book-author-input");
let bookDescriptionInput = document.getElementById("short-description-input");

addPopupButton.addEventListener("click", function () {
  overlay.style.display = "block";
  popupBox.style.display = "block";
});

cancelPopup.addEventListener("click", function (event) {
  event.preventDefault();
  overlay.style.display = "none";
  popupBox.style.display = "none";
});

addBookButton.addEventListener("click", function (event) {
  event.preventDefault();

  let div = document.createElement("div");
  div.classList.add("book-container");

  div.innerHTML = `
    <h2>${bookTitleInput.value}</h2>
    <h5>${bookAuthorInput.value}</h5>
    <p>${bookDescriptionInput.value}</p>
    <button onclick="deleteBook(event)">delete</button>
  `;

  container.appendChild(div);

  overlay.style.display = "none";
  popupBox.style.display = "none";

  bookTitleInput.value = "";
  bookAuthorInput.value = "";
  bookDescriptionInput.value = "";
});

function deleteBook(event) {
  event.target.parentElement.remove();
}
