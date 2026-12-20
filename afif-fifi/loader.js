
// ===================================
// ELEMENT
// ===================================
const loader = document.getElementById("loader-wrapper");
const cover = document.getElementById("coverPage");
const loaderName = loader?.querySelector(".loader-name");


// ===================================
// LOADER STATE
// ===================================
let pageLoaded = document.readyState === "complete";
let animationFinished = false;
let loaderFinished = false;


// ===================================
// START LOADER
// ===================================
if (loader && cover && loaderName) {

  loader.classList.add("show");


  // ===================================
  // NAME ANIMATION FINISHED
  // ===================================
  loaderName.addEventListener("animationend", (event) => {

    if (event.animationName !== "revealLoaderName") return;

    // Waktu menikmati tampilan loader
    setTimeout(() => {

      animationFinished = true;

      tryFinishLoader();

    }, 900);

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


    // ===================================
    // SHOW COVER AFTER FADE OUT
    // ===================================
    loader.addEventListener("transitionend", (event) => {

      if (
        event.target !== loader ||
        event.propertyName !== "opacity"
      ) {
        return;
      }

      cover.classList.remove("hidden");

      requestAnimationFrame(() => {

        setTimeout(() => {

          cover.classList.add("show");

        }, 120);

      });

    }, { once: true });

  }

}
