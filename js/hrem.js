const tabs = document.querySelectorAll(".tab-btn");
const panes = document.querySelectorAll(".tab-pane");

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Снять активные классы
    tabs.forEach((tab) => tab.classList.remove("active"));
    panes.forEach((pane) => pane.classList.remove("active"));
    // Поставить активный
    btn.classList.add("active");
    document
      .querySelector(`.tab-pane[data-tab="${btn.dataset.tab}"]`)
      .classList.add("active");
  });
});
