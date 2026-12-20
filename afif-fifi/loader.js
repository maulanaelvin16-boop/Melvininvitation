
// ===================================
// ELEMENT
// ===================================
const loader = document.getElementById("loader-wrapper");
const cover = document.getElementById("coverPage");

// ===================================
// LOADER STATE
// ===================================
let pageLoaded = document.readyState === "complete";
let animationFinished = false;
let loaderFinished = false;

// ===================================
// START LOADER ANIMATION
// ===================================
const loaderName = loader.querySelector(".loader-name");

loaderName.addEventListener("animationend", (event) => {

  if (event.animationName !== "revealLoaderName") return;

  animationFinished = true;

  tryFinishLoader();

}, { once: true });

// ===================================
// PAGE FINISHED LOADING
// ===================================
window.addEventListener("load", () => {

  pageLoaded = true;

  tryFinishLoader();

}, { once: true });

// ===================================
// CHECK LOADER CONDITIONS
// ===================================
function tryFinishLoader() {

  if (!pageLoaded || !animationFinished || loaderFinished) {
    return;
  }

  loaderFinished = true;

  // Hide loader
  loader.classList.add("hide");

  // Show cover after fade-out
  loader.addEventListener("transitionend", (event) => {

    if (event.target !== loader || event.propertyName !== "opacity") {
      return;
    }

    cover.classList.remove("hidden");

    requestAnimationFrame(() => {
      cover.classList.add("show");
    });

  }, { once: true });

}
