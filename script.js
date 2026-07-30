const filterButtons = document.querySelectorAll(".filter-buttons .btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let visibleImages = [];
let currentIndex = 0;

// Filter Gallery Items
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelector(".filter-buttons .active")
      .classList.remove("active");
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    galleryItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
    updateVisibleList();
  });
});

function updateVisibleList() {
  visibleImages = Array.from(galleryItems)
    .filter((item) => item.style.display !== "none")
    .map((item) => item.querySelector("img").src);
}

// Open Lightbox
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    updateVisibleList();
    const imgSrc = item.querySelector("img").src;
    currentIndex = visibleImages.indexOf(imgSrc);

    showImage(currentIndex);
    lightbox.classList.add("active");
  });
});

function showImage(index) {
  lightboxImg.src = visibleImages[index];
}

// Navigation Controls
prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + visibleImages.length) % visibleImages.length;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleImages.length;
  showImage(currentIndex);
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});
