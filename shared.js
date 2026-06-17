var backdrop = document.querySelector(".backdrop");
var modal = document.querySelector(".modal");
var modalNoButton = document.querySelector(".modal__action--negative");
var selectPlanButtons = document.querySelectorAll(".plan button");
var toggleButton = document.querySelector(".toggle-button");
var mobileNav = document.querySelector(".mobile-nav");
const btnCTA = document.querySelector(".main-nav__item--cta");

// console.dir(backdrop.style['background-image']);

// console.dir(backdrop);
for (var i = 0; i < selectPlanButtons.length; i++) {
  selectPlanButtons[i].addEventListener("click", function () {
    // modal.style.display = "block";
    // backdrop.style.display = "block";
    // modal.className = 'open'; // This will actually overwrite the complete class list
    modal.style.display = "block";
    backdrop.style.display = "block";
    setTimeout(() => {
      modal.classList.add("open");
      backdrop.classList.add("open");
    }, 1);
  });
}

backdrop.addEventListener("click", function () {
  // mobileNav.style.display = 'none';
  mobileNav.classList.remove("open");
  closeModal();
});

if (modalNoButton) {
  modalNoButton.addEventListener("click", closeModal);
}

function closeModal() {
  //   backdrop.style.display = "none";
  //   modal.style.display = "none";
  if (modal) {
    modal.classList.remove("open");
  }
  backdrop.classList.remove("open");

  setTimeout(() => {
    modal.style.display = "none";
    backdrop.style.display = "none";
  }, 400);
}

toggleButton.addEventListener("click", function () {
  // mobileNav.style.display = 'block';
  // backdrop.style.display = 'block';
  mobileNav.classList.add("open");
  backdrop.classList.add("open");
});

btnCTA.addEventListener("animationstart", (e) => {
  console.log("Animation Started", e);
});
btnCTA.addEventListener("animationiteration", (e) => {
  console.log("Animation Iterated", e);
});
btnCTA.addEventListener("animationend", (e) => {
  console.log("Animation Ended", e);
});
