// Слайдер с кликом по фото + кнопки внизу справа
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  const sliderContainer = document.querySelector(".slider"); // Контейнер слайдера

  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
    });
    slides[index].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  // Обработчик клика по слайдеру (слева/справа)
  sliderContainer.addEventListener("click", function (e) {
    const rect = sliderContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width / 2) {
      prevSlide();
    } else {
      nextSlide();
    }
  });

  // Обработчики для новых кнопок
  const upButton = document.querySelector(".nav-btn.up");
  const downButton = document.querySelector(".nav-btn.down");

  upButton.addEventListener("click", prevSlide);
  downButton.addEventListener("click", nextSlide);

  // Автоматическая смена — НЕТ
});

document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.querySelector(".toggle-btn");
  const accordionContent = document.querySelector(".accordion-content");

  toggleBtn.addEventListener("click", function () {
    const isExpanded = this.getAttribute("aria-expanded") === "true";

    this.setAttribute("aria-expanded", !isExpanded);
    accordionContent.style.display = isExpanded ? "none" : "block";

    // Для анимации можно использовать классы
    if (!isExpanded) {
      accordionContent.classList.add("show");
    } else {
      accordionContent.classList.remove("show");
    }
  });
  document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".toggle-btn");
    const accordionContent = document.querySelector(".accordion-content");

    toggleBtn.addEventListener("click", function () {
      const isExpanded = this.getAttribute("aria-expanded") === "true";

      // Меняем состояние
      this.setAttribute("aria-expanded", !isExpanded);

      // Показываем/скрываем контент
      if (!isExpanded) {
        accordionContent.style.display = "block";
      } else {
        accordionContent.style.display = "none";
      }
    });
  });
});
