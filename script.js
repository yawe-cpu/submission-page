"use strict";

const photos = [
  { src: "images/profile-selfie.jpeg", alt: "Portrait of Yawe John Joel" },
  { src: "images/campus-photo.jpeg", alt: "Yawe John Joel at a campus event" }
];

const photo = document.getElementById("profile-photo");
const frame = document.getElementById("photo-frame");
const counter = document.getElementById("photo-count");
const previousButton = document.getElementById("previous-photo");
const nextButton = document.getElementById("next-photo");
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const selectedPhoto = photos[activePhoto];

  frame.classList.remove("is-missing");
  photo.alt = selectedPhoto.alt;
  counter.textContent = `0${activePhoto + 1} / 0${photos.length}`;
  photo.src = selectedPhoto.src;
}

photo.addEventListener("load", () => {
  frame.classList.remove("is-missing");
});

photo.addEventListener("error", () => {
  frame.classList.add("is-missing");
});

previousButton.addEventListener("click", () => {
  showPhoto(activePhoto - 1);
});

nextButton.addEventListener("click", () => {
  showPhoto(activePhoto + 1);
});

photo.addEventListener("click", () => {
  showPhoto(activePhoto + 1);
});

photo.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showPhoto(activePhoto + 1);
  }
});

showPhoto(activePhoto);