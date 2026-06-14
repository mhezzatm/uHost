const backdrop = document.querySelector(".backdrop");
const selectPlanButtons = document.querySelectorAll(".plan button");
const modal = document.querySelector(".modal");
const btnNo = document.querySelector(".modal__action--negative");
const btnToggle = document.querySelector(".toggle-button");
const navMobile = document.querySelector(".mobile-nav");

// console.dir(backdrop);

// backdrop.style.display = "block";

// console.log(selectPlanButtons);

if (selectPlanButtons.length > 0) {
  selectPlanButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      // backdrop.style.display = "block";
      // modal.style.display = "block";
      backdrop.classList.add("open");
      // backdrop.className = backdrop.className + " open";
      modal.classList.add("open");
    });
  });
} else {
  console.error("No buttons found");
}

btnNo.addEventListener("click", closeModal);
backdrop.addEventListener("click", closeModal);

function closeModal() {
  backdrop.classList.remove("open");
  modal.classList.remove("open");
  navMobile.classList.remove("open");
}

btnToggle.addEventListener("click", (e) => {
  navMobile.classList.add("open");
  backdrop.classList.add("open");
});
