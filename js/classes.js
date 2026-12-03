// R3 · Cards from data, with filter
// The cards are created from the "classes" array in data.js.
// The category buttons show only the classes of that category.
const cardsBox = document.querySelector("#cards");
const emptyText = document.querySelector("#empty");
const filterButtons = document.querySelectorAll(".filter-btn");

// Draws the cards for the given list of classes
function renderCards(list) {
  cardsBox.replaceChildren(); // remove the old cards

  if (list.length === 0) {
    emptyText.classList.remove("hidden");
    return;
  }
  emptyText.classList.add("hidden");

  list.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const trainer = document.createElement("p");
    trainer.textContent = "Trainer: " + item.trainer;

    const time = document.createElement("p");
    time.textContent = "Time: " + item.time;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = item.price + " ₸";

    card.append(title, trainer, time, price);
    cardsBox.append(card);
  });
}

// Click on a category button: make it active and show only that category
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    if (category === "all") {
      renderCards(classes);
    } else {
      const filtered = classes.filter((item) => item.category === category);
      renderCards(filtered);
    }
  });
});

// Show all cards when the page opens
renderCards(classes);
