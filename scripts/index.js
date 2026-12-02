// ===== LOGIN PAGE SCRIPTS =====

// Putar lagu saat user pertama kali interaksi (klik/ketik)
let songStarted = false;
function startLoginSong() {
  if (songStarted) return;
  const song = document.querySelector(".login-song");
  if (song) {
    song.volume = 0.5;
    song.play().catch(() => {});
    songStarted = true;
  }
  document.removeEventListener("click", startLoginSong);
  document.removeEventListener("keydown", startLoginSong);
}
document.addEventListener("click", startLoginSong);
document.addEventListener("keydown", startLoginSong);

// Form submit
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // GANTI "user" DI SINI kalau mau username/password lain
  if (username === "HACKER" && password === "HACKER") {
    Swal.fire({
      icon: "success",
      title: "Akses diterima",
      text: "Selamat datang, sayang 💖",
      showConfirmButton: false,
      timer: 1500,
      background: "#0a0a0a",
      color: "#ff69b4",
    }).then(function () {
      // Hentikan lagu login sebelum pindah halaman
      const song = document.querySelector(".login-song");
      if (song) song.pause();
      // Pindah ke halaman cerita
      window.location.href = "birthday.html";
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Akses ditolak",
      text: "Coba cek lagi username sama passwordnya ya :)",
      confirmButtonText: "Coba lagi",
      confirmButtonColor: "#ff69b4",
      background: "#0a0a0a",
      color: "#ff69b4",
    });
  }
}
