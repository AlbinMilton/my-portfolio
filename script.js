//1
// const name = "Albin Milton";
// const role = "Software Engineer";

// const introduction = document.getElementById("intro_text");
// introduction.textContent = `Hello, I’m ${name}, a ${role}`;

//2
const skillSection = document.getElementById("skills");
const skills = ["JavaScript", "CSS", "HTML", "Python"];

const skillList = document.createElement("ul");
for (const skill of skills) {
  const listItem = document.createElement("li");
  listItem.textContent = skill;
  skillList.appendChild(listItem);
}
skillSection.appendChild(skillList);

//3
const aboutMe = {
  name: "Albin Milton",
  age: 18,
  location: "Stockholm",
};
const aboutSection = document.querySelector(".about-section p");
function displayAboutMe(aboutMe) {
  aboutSection.textContent = `My name is ${aboutMe.name}, 
  I'm ${aboutMe.age} years old and 
  I live in ${aboutMe.location}.`;
}
displayAboutMe(aboutMe);

//4
const form = document.getElementById("myForm");
const input_name = document.getElementById("inputName");
const input_email = document.getElementById("inputEmail");
const input_phone = document.getElementById("inputPhoneNumber");
const formLog = document.getElementById("formLog");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (
    input_name.value === "" ||
    input_email.value === "" ||
    input_phone.value === ""
  ) {
    formLog.textContent = `Form not submitted, fill in all fields`;
    console.log("Form not submitted, fill in all fields");
    return;
  }
  formLog.textContent = `Form submitted`;
  console.log("Form submitted");
});

//Dark Light Mode Toggle
const themeToggleButton = document.getElementById("theme-toggle");

const toggleTheme = () => {
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
};
themeToggleButton.addEventListener("click", toggleTheme);

window.addEventListener("load", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
});

//Back to Top Button
const toTopButton = document.getElementById("to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    toTopButton.style.display = "block";
  } else {
    toTopButton.style.display = "none";
  }
});

toTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//Typing effect for the hero h1
const heroText = document.querySelector(".hero h1");
const phrase = "Hello, I’m Albin Milton";
(async function animateTyping() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const typingSpeed = 150;
  const deletingSpeed = 75;
  const pause = 2000;

  while (true) {
    for (let i = 1; i <= phrase.length; i++) {
      heroText.textContent = phrase.slice(0, i);
      await wait(typingSpeed);
    }
    await wait(pause);
    for (let i = phrase.length; i >= 0; i--) {
      heroText.textContent = phrase.slice(0, i);
      await wait(deletingSpeed);
    }
    await wait(typingSpeed);
  }
})();
