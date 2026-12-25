
// ===============================
// ELEMENT
// ===============================
let allWishes = [];
let showAllWishes = false;

const rsvpForm = document.getElementById("rsvpForm");
const submitButton = rsvpForm.querySelector('button[type="submit"]');
const spinner = submitButton.querySelector(".spinner");
const successIcon = submitButton.querySelector(".success-icon");
const buttonText = submitButton.querySelector(".button-text");

const guestName = document.getElementById("guestName");
const guestWish = document.getElementById("guestWish");

const guestNameError = document.getElementById("guestNameError");
const attendanceError = document.getElementById("attendanceError");
const guestCountError = document.getElementById("guestCountError");
const guestWishError = document.getElementById("guestWishError");

const wishList = document.getElementById("wishList");

const totalWishCount = document.getElementById("totalWishCount");
const totalAttend = document.getElementById("totalAttend");
const totalAbsent = document.getElementById("totalAbsent");

const wishSkeleton = document.getElementById("wishSkeleton");

const attendance = document.getElementById("attendance");
const guestCountWrapper = document.getElementById("guestCountWrapper");
const guestCount = document.getElementById("guestCount");
const toggleWishes = document.getElementById("toggleWishes");

wishList.style.display = "none";

// ===============================
// CUSTOM SELECT
// ===============================
const attendanceSelect = document.getElementById("attendance-select");
const selectDisplay = attendanceSelect.querySelector(".select-display");
const selectText = attendanceSelect.querySelector(".select-text");
const selectOption = attendanceSelect.querySelectorAll(".select-option");

const attendanceGroup = attendanceSelect.closest(".form-group");

selectDisplay.addEventListener("click", () => {
  attendanceSelect.classList.toggle("open");

  attendanceGroup.classList.toggle(
    "active",
    attendanceSelect.classList.contains("open")
  );
});

selectOption.forEach(option => {
  option.addEventListener("click", () => {
    attendance.value = option.dataset.value;
    selectText.textContent = option.dataset.value;

    attendanceSelect.classList.remove("open");
    attendanceGroup.classList.remove("active");

    selectOption.forEach(o => o.classList.remove("selected"));
    option.classList.add("selected");

    attendance.dispatchEvent(new Event("change"));
  });
});

document.addEventListener("click", e => {
  if (!attendanceSelect.contains(e.target)) {
    attendanceSelect.classList.remove("open");
    attendanceGroup.classList.remove("active");
  }
});

// ===============================
// ERROR FUNCTION
// ===============================
function showError(input, errorElement, message) {
  if (input.id === "attendance") {
    attendanceSelect.classList.add("error");
  } else {
    input.classList.add("error");
  }

  errorElement.textContent = message;
  errorElement.classList.add("show");
}

function clearError(input, errorElement) {
  if (input.id === "attendance") {
    attendanceSelect.classList.remove("error");
  } else {
    input.classList.remove("error");
  }

  errorElement.textContent = "";
  errorElement.classList.remove("show");
}

function clearAllErrors() {
  clearError(guestName, guestNameError);
  clearError(attendance, attendanceError);
  clearError(guestCount, guestCountError);
  clearError(guestWish, guestWishError);
}

// ===============================
// TOAST
// ===============================
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ===============================
// VALIDASI FORM
// ===============================
function validateForm() {
  clearAllErrors();

  let isValid = true;

  // Nama
  if (!guestName.value.trim()) {
    showError(
      guestName,
      guestNameError,
      "Nama wajib diisi."
    );

    isValid = false;
  }

  // Kehadiran
  if (!attendance.value) {
    showError(
      attendance,
      attendanceError,
      "Silakan pilih konfirmasi kehadiran."
    );

    isValid = false;
  }

  // Jumlah tamu
  if (
    attendance.value === "Hadir" &&
    (!guestCount.value || Number(guestCount.value) < 1)
  ) {
    showError(
      guestCount,
      guestCountError,
      "Jumlah tamu minimal 1."
    );

    isValid = false;
  }

  // Ucapan
  if (!guestWish.value.trim()) {
    showError(
      guestWish,
      guestWishError,
      "Mohon tuliskan doa atau ucapan untuk kedua mempelai."
    );

    isValid = false;
  }

  return isValid;
}

// ===============================
// CHANGE STATUS
// ===============================
guestName.addEventListener("input", () => {
  clearError(guestName, guestNameError);
});

guestCount.addEventListener("input", () => {
  clearError(guestCount, guestCountError);
});

guestWish.addEventListener("input", () => {
  clearError(guestWish, guestWishError);
});

attendance.addEventListener("change", () => {
  clearError(attendance, attendanceError);

  if (attendance.value === "Hadir") {
    guestCountWrapper.classList.add("show");
  } else {
    guestCountWrapper.classList.remove("show");
    guestCount.value = "";

    clearError(guestCount, guestCountError);
  }
});

// ===================================
// SUBMIT RSVP — DEMO MODE
// ===================================
rsvpForm.addEventListener("submit", async e => {
  e.preventDefault();

  if (!validateForm()) return;

  // Loading
  submitButton.disabled = true;

  successIcon.classList.add("hidden");
  spinner.classList.remove("hidden");
  buttonText.textContent = "Mengirim...";

  // Simulasi proses pengiriman
  await new Promise(resolve => setTimeout(resolve, 2000));

  // RESET FORM
  rsvpForm.reset();

  attendance.value = "";
  selectText.textContent = "Konfirmasi Kehadiran";

  attendanceSelect.classList.remove("open");
  attendanceGroup.classList.remove("active");

  selectOption.forEach(option => {
    option.classList.remove("selected");
  });

  // Sembunyikan jumlah tamu
  guestCountWrapper.classList.remove("show");

  // Hapus pesan error
  clearAllErrors();

  // Status tombol sukses
  spinner.classList.add("hidden");
  successIcon.classList.remove("hidden");

  buttonText.textContent = "Terimakasih!";

  showToast("Ucapan berhasil dikirim ❤️");

  setTimeout(() => {
    successIcon.classList.add("hidden");
    buttonText.textContent = "Kirim Ucapan";
    submitButton.disabled = false;
  }, 1200);
});

// ===================================
// AVATAR COLOR
// ===================================
const avatarColors = [
  "linear-gradient(135deg,#C89B7B,#E5C7B0)",
  "linear-gradient(135deg,#7AA6C2,#BFD8EA)",
  "linear-gradient(135deg,#8F9D74,#C6D4B3)",
  "linear-gradient(135deg,#C28AA5,#E7C6D7)",
  "linear-gradient(135deg,#8C7BB8,#C9BCE8)",
  "linear-gradient(135deg,#C89E63,#E6C999)",
  "linear-gradient(135deg,#6F9D91,#B6D9D0)",
  "linear-gradient(135deg,#B98474,#E5C1B8)",
  "linear-gradient(135deg,#6E8E7A,#B8D0C0)",
  "linear-gradient(135deg,#8A6E63,#D8C2B8)",

  // Soft Pink Collection
  "linear-gradient(135deg,#B97886,#E4BFC6)",
  "linear-gradient(135deg,#A96F7B,#DDB4BC)",
  "linear-gradient(135deg,#C48A91,#E8C5C9)",
  "linear-gradient(135deg,#9E7180,#D5B2BD)",
  "linear-gradient(135deg,#C08B83,#E3C0B9)",
  "linear-gradient(135deg,#A97887,#D9B4C0)",
  "linear-gradient(135deg,#B88996,#E1C1CB)",
  "linear-gradient(135deg,#C39A9F,#E7CDD0)",
  "linear-gradient(135deg,#A77D86,#D8B7BD)",
  "linear-gradient(135deg,#B58A82,#DFC1BA)"
];

function getAvatarColor(name) {
  let hash = 0;

  for (let i = 0; i < name.length; i++) {
    hash += name.charCodeAt(i);
  }

  return avatarColors[hash % avatarColors.length];
}

// ===================================
// DATA UCAPAN CONTOH
// ===================================
allWishes = [
  {
    id: "demo-1",
    name: "Andi & Keluarga",
    attendance: "Hadir",
    guestCount: 2,
    wish: "Selamat menempuh hidup baru. Semoga menjadi keluarga yang selalu dipenuhi kebahagiaan, cinta, dan keberkahan."
  },
  {
    id: "demo-2",
    name: "Siti Amelia",
    attendance: "Hadir",
    guestCount: 1,
    wish: "Selamat atas pernikahannya! Semoga perjalanan cinta kalian selalu indah dan langgeng hingga akhir hayat."
  },
  {
    id: "demo-3",
    name: "Rizky Pratama",
    attendance: "Tidak Hadir",
    guestCount: 0,
    wish: "Mohon maaf belum bisa hadir. Doa terbaik selalu menyertai kalian berdua. Semoga menjadi keluarga sakinah, mawaddah, warahmah."
  },
  {
    id: "demo-4",
    name: "Dewi & Keluarga",
    attendance: "Hadir",
    guestCount: 3,
    wish: "Barakallah untuk kedua mempelai. Semoga selalu diberikan kebahagiaan, kesehatan, dan rezeki yang berlimpah."
  },
  {
    id: "demo-5",
    name: "Fajar Maulana",
    attendance: "Hadir",
    guestCount: 2,
    wish: "Selamat berbahagia! Semoga cinta dan kasih sayang selalu tumbuh dalam rumah tangga kalian."
  }
];

// ===================================
// BUAT CARD UCAPAN
// ===================================
function createWishCard(data) {
  const card = document.createElement("div");

  card.className = "wish-card";
  card.dataset.id = data.id;

  card.innerHTML = `
    <div class="wish-header">
      <div class="wish-user">

        <div
          class="wish-avatar"
          style="background:${getAvatarColor(data.name)}">
          ${data.name.charAt(0).toUpperCase()}
        </div>

        <div class="wish-info">
          <div class="wish-top">

            <h3 class="wish-name"></h3>

            <span class="attendance-badge ${
              data.attendance === "Hadir" ? "hadir" : "tidak-hadir"
            }">
              ${data.attendance}
            </span>

            ${
              data.attendance === "Hadir"
                ? `
                  <span class="guest-total">
                    <svg class="guest-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                    ${data.guestCount} Orang
                  </span>
                `
                : ""
            }

          </div>
        </div>
      </div>
    </div>

    <p class="wish-message"></p>

    <div class="wish-time">Contoh ucapan</div>
  `;

  // Masukkan teks sebagai teks biasa
  // agar tidak ditafsirkan sebagai HTML
  card.querySelector(".wish-name").textContent = data.name;
  card.querySelector(".wish-message").textContent = data.wish;

  return card;
}

// ===================================
// ANIMATE STATISTIK
// ===================================
function animateCounter(element, target) {
  const current = Number(element.dataset.value ?? 0);

  if (current === target) {
    element.textContent = target;
    return;
  }

  const duration = 700;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min(
      (now - startTime) / duration,
      1
    );

    const eased = 1 - Math.pow(1 - progress, 3);

    const value = Math.round(
      current + (target - current) * eased
    );

    element.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
      element.dataset.value = target;
    }

    const card = element.closest(".wish-stats-item");

    if (card) {
      card.classList.remove("pulse");

      void card.offsetWidth;

      card.classList.add("pulse");
    }
  }

  requestAnimationFrame(update);
}

// ===================================
// WISH STATISTIK
// ===================================
function updateWishStats() {
  const hadir = allWishes.filter(
    wish => wish.attendance === "Hadir"
  ).length;

  const tidak = allWishes.filter(
    wish => wish.attendance === "Tidak Hadir"
  ).length;

  animateCounter(totalWishCount, allWishes.length);
  animateCounter(totalAttend, hadir);
  animateCounter(totalAbsent, tidak);
}

// ===================================
// RENDERING UCAPAN
// ===================================
function renderWishes(animateNewOnly = false) {
  wishList.innerHTML = "";

  if (allWishes.length === 0) {
    wishList.innerHTML = `
      <p class="wish-empty">
        Belum ada ucapan, jadilah yang pertama mengucapkan doa dan restu untuk kedua mempelai!
      </p>
    `;

    toggleWishes.classList.add("hidden");
    return;
  }

  const wishesToShow = showAllWishes
    ? allWishes
    : allWishes.slice(0, 3);

  wishesToShow.forEach((data, index) => {
    const card = createWishCard(data);

    // Tampilkan tiga card pertama langsung
    if (!animateNewOnly || index < 3) {
      card.classList.add("show");
    }

    wishList.appendChild(card);

    // Animasi untuk card lainnya
    if (!card.classList.contains("show")) {
      wishObserver.observe(card);
    }
  });

  if (allWishes.length <= 3) {
    toggleWishes.classList.add("hidden");
  } else {
    toggleWishes.classList.remove("hidden");

    toggleWishes.textContent = showAllWishes
      ? "Sembunyikan Ucapan"
      : "Lihat Semua Ucapan";
  }
}

// ===================================
// TOGGLE SEMUA UCAPAN
// ===================================
toggleWishes.addEventListener("click", () => {
  if (showAllWishes) {
    showAllWishes = false;

    renderWishes();

    document.querySelector("#rsvp").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  } else {
    showAllWishes = true;

    renderWishes(true);
  }
});

// ===================================
// LOAD DATA DEMO
// ===================================
function loadWishes() {
  // Atur nilai awal statistik
  totalWishCount.dataset.value = 0;
  totalAttend.dataset.value = 0;
  totalAbsent.dataset.value = 0;

  // Tampilkan statistik dari data contoh
  updateWishStats();

  // Tampilkan daftar ucapan contoh
  renderWishes();

  // Hilangkan skeleton
  wishSkeleton.classList.add("hidden");
  wishList.style.display = "block";
}

loadWishes();
