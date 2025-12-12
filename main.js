//start offers section//
const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

function slide(to) {
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);

// Auto-slide every 5 seconds
setInterval(() => slide(1), 5000);
// end offers secion//

// //start menu section//
// var menuItems = [
//   {
//     name: "LASAL CHEESE",
//     price: "$18.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food1.png",
//   },
//   {
//     name: "JUMBO CRAB SHRIMP",
//     price: "$24.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food2.png",
//   },
//   {
//     name: "KOKTAIL JUICE",
//     price: "$12.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food3.png",
//   },
//   {
//     name: "CAPO STEAK",
//     price: "$60.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food4.png",
//   },
//   {
//     name: "ORGANIC FRUIT SALAD",
//     price: "$8.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food5.png",
//   },
//   {
//     name: "CHEESE PIZZA",
//     price: "$18.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food6.png",
//   },
//   {
//     name: "KOFTA MEAT",
//     price: "$40.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food7.jpeg",
//   },
//   {
//     name: "SPANISH PIES",
//     price: "$14.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food8.jpeg",
//   },
//   {
//     name: "CHEESE TOST",
//     price: "$6.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food9.jpeg",
//   },
//   {
//     name: "FRUIT SALAD",
//     price: "$14.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food10.jpeg",
//   },
//   {
//     name: "CHICKEN SHAWARMA",
//     price: "$20.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food11.jpeg",
//   },
//   {
//     name: "MEGA CHEESE PIZZA",
//     price: "$30.00",
//     description: "Lorem ipsum dolor sit amet consectetur.",
//     image: "./img/food12.jpeg",
//   },
// ];
// // end menu section//

// start gallery section//
var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var img = document.querySelectorAll(".img-gallery img");

var imgArr = Array.from(img);
var currentIndex = 0;

function showImage(index) {
  boxItem.style.backgroundImage = `url(${imgArr[index].src})`;
}

imgArr.forEach((img, i) => {
  img.addEventListener("click", () => {
    BoxContainer.style.display = "flex";
    currentIndex = i;
    showImage(currentIndex);
  });
});

BtnClose.addEventListener("click", () => {
  BoxContainer.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imgArr.length;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imgArr.length) % imgArr.length;
  showImage(currentIndex);
});

BoxContainer.addEventListener("click", (event) => {
  if (event.target === BoxContainer) {
    BoxContainer.style.display = "none";
  }
});
// end gallery section//

// ==================== FORM VALIDATION ====================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var subjectError = document.getElementById("subject-error");
  var messageError = document.getElementById("message-error");

  nameError.textContent = "";
  emailError.textContent = "";
  subjectError.textContent = "";
  messageError.textContent = "";

  var valid = true;

  if (name === "" || name.length < 3 || name.length > 15) {
    nameError.textContent = "Name must be 3–15 characters.";
    valid = false;
  }

  if (email === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  }

  if ((subject !== "" && subject.length < 3) || subject.length > 20) {
    subjectError.textContent = "Subject must be at least 3–20 characters.";
    valid = false;
  }

  if ((message !== "" && message.length < 5) || message.length > 50) {
    messageError.textContent = "Message must be at least 5–50characters.";
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
  }
});