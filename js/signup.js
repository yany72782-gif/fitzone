// R4 · The form works
// When the form is submitted, JavaScript checks it.
// The page does not reload. Wrong fields get a message under them.
// If everything is correct, a success message appears and the form is cleared.
const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const successText = document.querySelector("#success");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const ageError = document.querySelector("#age-error");

function validateForm() {
  let isValid = true;

  // 1. Name is not empty (trim removes spaces, so "   " counts as empty)
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  // 2. Email has the right format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Please enter your email.";
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Enter an email like name@mail.kz.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  // 3. Topic check: age must be 16 or more
  const age = Number(ageInput.value);
  if (ageInput.value === "") {
    ageError.textContent = "Please enter your age.";
    isValid = false;
  } else if (age < 16 || age > 100) {
    ageError.textContent = "You must be 16 or older.";
    isValid = false;
  } else {
    ageError.textContent = "";
  }

  return isValid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  successText.classList.add("hidden");

  if (validateForm()) {
    // textContent, not innerHTML: the name is typed by the visitor (safe from XSS)
    successText.textContent = "Thank you, " + nameInput.value.trim() + "! We will contact you soon.";
    successText.classList.remove("hidden");
    form.reset();
  }
});
