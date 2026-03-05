
// ===== Image Carousel =====
const mainImage = document.getElementById("mainImage");
const zoomResult = document.getElementById("zoomResult");

mainImage.addEventListener("mousemove", function (e) {
  zoomResult.style.display = "block";

  const rect = mainImage.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const width = mainImage.offsetWidth;
  const height = mainImage.offsetHeight;

  const zoomLevel = 2.5;

  zoomResult.style.backgroundImage = `url('${mainImage.src}')`;
  zoomResult.style.backgroundSize =
    width * zoomLevel + "px " + height * zoomLevel + "px";

  const xPercent = (x / width) * 100;
  const yPercent = (y / height) * 100;

  zoomResult.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
});

mainImage.addEventListener("mouseleave", function () {
  zoomResult.style.display = "none";
});


// ===== Image Carousel =====
// ===== Product Image Carousel =====

const thumbnails = document.querySelectorAll(".thumb");
let currentIndex = 0;

function changeImage(index) {

  thumbnails.forEach(t => t.classList.remove("active"));

  mainImage.src = thumbnails[index].dataset.img;

  thumbnails[index].classList.add("active");

  currentIndex = index;

}

thumbnails.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    changeImage(index);

  });

});

mainImage.addEventListener("click", (e) => {

  const rect = mainImage.getBoundingClientRect();

  const clickX = e.clientX - rect.left;

  const width = rect.width;

  if (clickX < width / 2) {

    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = thumbnails.length - 1;
    }

  }
  else {

    currentIndex++;

    if (currentIndex >= thumbnails.length) {
      currentIndex = 0;
    }

  }

  changeImage(currentIndex);

});

// ===== FAQ ACCORDION =====

document.addEventListener("DOMContentLoaded", function () {

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const arrow = item.querySelector(".faq-arrow");

    if (item.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    }

    question.addEventListener("click", function () {

      if (item.classList.contains("active")) {

        item.classList.remove("active");
        answer.style.maxHeight = null;
        arrow.textContent = "▼";

      } else {

        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
        arrow.textContent = "▲";

      }

    });

  });

});

// ===== Catalogue Modal =====
// ===== Modals =====
const catalogueModal = document.getElementById("catalogueModal");
const callbackModal = document.getElementById("callbackModal");

const openCatalogue = document.getElementById("openCatalogue");
const openCallback = document.getElementById("openCallback");

const closeButtons = document.querySelectorAll(".close-btn");


if (openCatalogue) {
  openCatalogue.addEventListener("click", () => {
    catalogueModal.style.display = "flex";
  });
}


if (openCallback) {
  openCallback.addEventListener("click", () => {
    callbackModal.style.display = "flex";
  });
}


closeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    catalogueModal.style.display = "none";
    callbackModal.style.display = "none";
  });
});


window.addEventListener("click", (e) => {
  if (e.target === catalogueModal) catalogueModal.style.display = "none";
  if (e.target === callbackModal) callbackModal.style.display = "none";
});


// ===== Download Brochure Form =====
document.getElementById("catalogueForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Brochure download started!");
  catalogueModal.style.display = "none";
  window.location.href = "brochure.pdf";
});
