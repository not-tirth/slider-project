// Array of objects
let slides = [
  {
    image: "https://picsum.photos/id/1018/1000/400",
    title: "First Slide",
    desc: "This is the first slide description",
    interval: 10000,
  },
  {
    image: "https://picsum.photos/id/1015/1000/400",
    title: "Second Slide",
    desc: "This is the second slide description",
    interval: 2000,
  },
  {
    image: "https://picsum.photos/id/1019/1000/400",
    title: "Third Slide",
    desc: "This is the third slide description",
    interval: 3000,
  },
];

// Select DOM elements
let indicators = document.getElementById("carouselIndicators");
let inner = document.getElementById("carouselInner");

// Loop using forEach
slides.forEach(function (slide, index) {
  // Indicators
  indicators.innerHTML += `
    <button 
      type="button" 
      data-bs-target="#carouselExampleDark" 
      data-bs-slide-to="${index}" 
      class="${index === 0 ? "active" : ""}">
    </button>
  `;

  // Slides
  inner.innerHTML += `
    <div class="carousel-item ${index === 0 ? "active" : ""}" data-bs-interval="${slide.interval}">
      <img src="${slide.image}" class="d-block w-100" alt="${slide.title}">
      <div class="carousel-caption d-none d-md-block">
        <h5 class="text-light">${slide.title}</h5>
        <p class="text-light">${slide.desc}</p>
      </div>
    </div>
  `;
});
