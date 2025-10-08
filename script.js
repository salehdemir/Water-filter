// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

const products = [
  {
    img: "./images/product 16.jpg",
    alt: "Water Filter System",
  },
  {
    img: "./images/product 2.jpg",
    alt: "Filter Cartridge",
  },
  {
    img: "./images/product 4.jpg",
    alt: "Blue Water Filter",
  },
  {
    img: "./images/product 12.jpg",
    alt: "Filter Set Collection",
  },
  {
    img: "./images/product 5.jpg",
    alt: "Advanced Filter System",
  },
  {
    img: "./images/product 6.jpg",
    alt: "Clean Water Dispenser",
  },
  {
    img: "./images/product 7.jpg",
    alt: "Water Filter System",
  },
  {
    img: "./images/product 8.jpg",
    alt: "Filter Cartridge",
  },
  {
    img: "./images/product 9.jpg",
    alt: "Blue Water Filter",
  },
  {
    img: "./images/product 10.jpg",
    alt: "Filter Set Collection",
  },
  {
    img: "./images/product 11.jpg",
    alt: "Advanced Filter System",
  },
  {
    img: "./images/product 12.jpg",
    alt: "Clean Water Dispenser",
  },
  {
    img: "./images/product 13.jpg",
    alt: "Blue Water Filter",
  },
  {
    img: "./images/product 14.jpg",
    alt: "Filter Set Collection",
  },
  {
    img: "./images/product 15.jpg",
    alt: "Advanced Filter System",
  },
  {
    img: "./images/product 1.jpg",
    alt: "Clean Water Dispenser",
  },
];

// render products dynamically
const productContainer = document.getElementById("product-container");
products.forEach((p) => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `<img src="${p.img}" alt="${p.alt}" />`;
  productContainer.appendChild(card);
});

// Carousel scroll buttons
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

nextBtn.addEventListener("click", () => {
  productContainer.scrollBy({ left: 300, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  productContainer.scrollBy({ left: -300, behavior: "smooth" });
});

let autoScrollInterval;

function startAutoScroll() {
  autoScrollInterval = setInterval(() => {
    productContainer.scrollBy({ left: 300, behavior: "smooth" });

    if (
      productContainer.scrollLeft + productContainer.clientWidth >=
      productContainer.scrollWidth - 10
    ) {
      setTimeout(() => {
        productContainer.scrollTo({ left: 0, behavior: "smooth" });
      }, 1000);
    }
  }, 3000);
}

productContainer.addEventListener("mouseenter", () => {
  clearInterval(autoScrollInterval);
});

productContainer.addEventListener("mouseleave", () => {
  startAutoScroll();
});

startAutoScroll();

const reviews = [
  {
  text: "“The portable filter completely transformed our camping trips! No more plastic bottles — Galaxy’s products are worth every pound.”",
  author: "Sahar Bahari",
},
{
  text: "“We installed the whole-house system, and the difference is incredible! The water tastes pure and feels noticeably softer.”",
  author: "Wahab Qurbani",
},
{
  text: "“Outstanding customer service and exceptional filter quality. I recommend Galaxy to anyone who values clean water.”",
  author: "Asadullah Hotal",
},
{
  text: "“Affordable, efficient, and perfect for our office. Everyone loves the new filtration system!”",
  author: "Lina Rajabi",
},

];

let currentReview = 0;
const text = document.getElementById("review-text");
const author = document.getElementById("review-author");
const dots = document.querySelectorAll(".dot");

function updateReview(index) {
  text.textContent = reviews[index].text;
  author.textContent = reviews[index].author;
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
}


setInterval(() => {
  currentReview = (currentReview + 1) % reviews.length;
  updateReview(currentReview);
}, 5000);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentReview = i;
    updateReview(i);
  });
});


updateReview(currentReview);


// Scroll To Top Button 
const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollToTopBtn.classList.add("show");
  } else {
    scrollToTopBtn.classList.remove("show");
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
