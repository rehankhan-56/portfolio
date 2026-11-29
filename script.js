
const Btn = document.getElementById("Btn");
const moreInfo = document.getElementById("moreInfo");

Btn.addEventListener("click", function () {
  moreInfo.classList.toggle("hidden");

  if (moreInfo.classList.contains("hidden")) {
    toggleBtn.textContent = "Read More";
  } else {
    toggleBtn.textContent = "Read Less";
  }
});


const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.style.color = "red";
    formMsg.textContent = "Please fill in all the fields.";
  } else if (!email.includes("@") || !email.includes(".")) {
    formMsg.style.color = "red";
    formMsg.textContent = "Please enter a valid email address.";
  } else {
    formMsg.style.color = "green";
    formMsg.textContent = "Thank you, " + name + "! Your message was sent successfully.";
    form.reset();
  }
});
