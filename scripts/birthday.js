const suratText = `Hai. Aku mau jujur sama kamu.

Waktu kamu tanya, aku bohong. Bukan aku yang ngasih mini gift card dan coklat itu. Tapi aku nggak bisa bilang jujur waktu itu. Maafin aku ya.

Sebenernya... aku awalnya iseng penasaran orang ini bisa tau akun ku ha "terkejutlah aku". dan kamu mirip sama ?. Dan aku lihat kamu tu hebat.
iya kamu hebat. Kamu bisa jalanin OSIS, KAR, EXOTIC, kelas IPA murni, semua bareng. Aku kagum. Aku bangga.

Ini bukan hadiah. tapi Ini pengakuan.`;

function startMatrix() {
  const canvas = document.getElementById("matrixCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const chars = "01♥❤LOVEKAMU0123456789".split("");
  const fontSize = 16; const columns = canvas.width / fontSize;
  const drops = Array.from({ length: columns }, () => Math.random() * -100);
  
  setInterval(() => {
    ctx.fillStyle = "rgba(10, 10, 10, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + "px monospace";
    drops.forEach((y, i) => {
      ctx.fillStyle = ["#ff69b4", "#ff1493", "#ffb6c1"][Math.floor(Math.random() * 3)];
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, y * fontSize);
      if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }, 50);
}

function typeWriter(element, text, speed = 100, callback) {
  let i = 0; element.innerHTML = "";
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
      i++; setTimeout(type, speed);
    } else if (callback) callback();
  }
  type();
}

function initGallery() {
  const photos = document.querySelectorAll(".gallery-photo");
  const dots = document.querySelectorAll(".gallery-dot");
  if (!photos.length) return;
  let idx = 0;
  setInterval(() => {
    photos.forEach(p => p.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));
    idx = (idx + 1) % photos.length;
    photos[idx].classList.add("active");
    dots[idx].classList.add("active");
  }, 3000);
}

window.addEventListener("load", () => {
  startMatrix();
  initGallery();

  Swal.fire({
    title: "Nyalakan lagu & mulai?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#ff69b4",
    confirmButtonText: "Iya",
    cancelButtonText: "Nanti",
    background: "#0a0a0a", color: "#ff69b4"
  }).then((res) => {
    if (res.isConfirmed) document.querySelector(".song").play().catch(()=>{});
    animationTimeline();
  });
});

const animationTimeline = () => {
  // 1. LOGIKA DRAGGABLE (GESER KERTAS)
  Draggable.create("#draggablePaper", {
    type: "x,y",
    bounds: "body",
    edgeResistance: 0.65,
    inertia: true
  });

  // 2. PECAH TEKS "KAMU HEBAT!" JADI HURUF PER HURUF
  const hbdText = document.querySelector(".wish-hbd");
  if (hbdText) {
    hbdText.innerHTML = `<span>${hbdText.innerHTML.split("").join("</span><span>")}</span>`;
  }

  const tl = gsap.timeline();
  
  tl.to(".container", 0.6, { visibility: "visible" })
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=3")

    // 3. MULAI KETIK SURAT
    .from(".four", 0.5, { opacity: 0, scale: 0.9 })
    .add(() => {
      tl.pause();
      typeWriter(document.getElementById("typedText"), suratText, 40, () => tl.resume());
    })
    .to(".four", 0.5, { opacity: 0, y: -50, pointerEvents: "none" }, "+=2")

    // 4. PERTANYAAN INTERAKTIF
    .from(".question-section", 0.7, { opacity: 0, y: 30 })
    .add(() => {
      tl.pause(); // Tahan animasi, tunggu user klik tombol
    });

  // LOGIKA TOMBOL PERTANYAAN
  document.getElementById("btnIya").addEventListener("click", () => {
    document.getElementById("answerResponse").innerHTML = "Emang sih, dari dulu juga cantik kok 😍✨";
    setTimeout(() => { gsap.to(".question-section", { opacity: 0, y: -20, onComplete: () => tl.resume() }); }, 2500);
  });

  document.getElementById("btnGa").addEventListener("click", () => {
    document.getElementById("answerResponse").innerHTML = "Salah! Cantik kamu itu cuma bisa dilihat sama orang yang tepat (yaitu aku) 😌💖";
    setTimeout(() => { gsap.to(".question-section", { opacity: 0, y: -20, onComplete: () => tl.resume() }); }, 3500);
  });

    // 5. LANJUTAN ANIMASI (PROFIL & GOMBALAN)
  tl.from(".six", 1, { opacity: 0, scale: 0.5 }, "+=1")
    .from(".hat", 0.8, { y: -100, opacity: 0, ease: "bounce.out" })
    
    // Percepat dikit animasi huruf muncul
    .staggerFrom(".wish-hbd span", 0.5, { opacity: 0, scale: 0, rotation: 180 }, 0.05)
    
    // ANIMASI TEKS GOMBALAN MUNCUL
    .from(".wish h5", 1, { opacity: 0, y: 30, ease: "power2.out" })
    
    // ⏳ JEDA 6 DETIK (Biar dia sempat baca dan senyum-senyum sendiri)
    .to({}, { duration: 10 }) 
    
    // BARU PINDAH KE QUOTE & SEMBUNYIKAN PROFIL
    .to(".six", 0.8, { opacity: 0, y: -30, pointerEvents: "none" })
    .to(".nine", 0.5, { opacity: 1, visibility: "visible", pointerEvents: "auto" })
    
    // MUNCULKAN QUOTE
    .from("#quotePart1", 1.5, { opacity: 0, y: 20 })
    
    // ⏳ JEDA 3 DETIK SEBELUM KOTAK KUIS MUNCUL
    .add(() => {
      gsap.from("#quizBox", 0.5, { opacity: 0, y: 20 });
      tl.pause(); // Tahan animasi, tunggu user isi kuis
    }, "+=3"); 


      // 6. LOGIKA QUIZ QUOTE FILM
  document.getElementById("guessBtn").addEventListener("click", () => {
    const val = document.getElementById("guessInput").value.toLowerCase().trim();
    const correctAnswers = ["milih kamu", "memilih kamu", "kamu", "tetap milih kamu"];
    
    if (correctAnswers.some(ans => val.includes(ans))) {
      Swal.fire({ 
        icon: "success", 
        title: "Benar!", 
        text: "Kamu inget ya 🥺", 
        background: "#0a0a0a", 
        color: "#ff69b4" 
      });
      
      // Sembunyikan kuis
      document.getElementById("quizBox").style.display = "none";
      
      // Munculkan sisa quote
      document.getElementById("finalQuoteFull").style.display = "block";
      document.getElementById("quoteSource").style.display = "block";
      document.getElementById("finalMessage").style.display = "block";
      
      // Putar lagu quote & matikan lagu utama
      const songUtama = document.querySelector(".song");
      if (songUtama) songUtama.pause();
      
      const laguQuote = document.querySelector(".quote-song");
      if (laguQuote) laguQuote.play().catch(()=>{});
      
      // Animasi munculin teks sisa quote
      gsap.from(".nine p:not(#quizBox)", 1, { opacity: 0, y: 20, stagger: 0.5 });

      // ==========================================
      // PESAN PENUTUP DI KERTAS BARU
      // ==========================================
      setTimeout(() => {
        // 1. Sembunyikan quote lama
        gsap.to(".final-quote, .quote-source, .final-message", 1, {
          opacity: 0,
          y: -20,
          onComplete: () => {
            // Sembunyikan elemen lama secara total
            document.querySelectorAll(".final-quote, .quote-source, .final-message").forEach(el => el.style.display = "none");
            
            // 2. Munculkan kertas baru
            const finalPaper = document.getElementById("finalDraggablePaper");
            finalPaper.style.display = "block";
            
            // 3. Bikin kertasnya bisa di-drag
            Draggable.create("#finalDraggablePaper", {
              type: "x,y",
              bounds: "body",
              edgeResistance: 0.65,
              inertia: true
            });

            // 4. Mulai ketik pesan penutupnya (GANTI TEKS DI BAWAH INI)
            const pesanPanjang = `HALO Nadhifa Rachma Maghfira hacker sudah tau kan ? nah coba sebelum kamu lanjut baca ini whatsapp orang nya bilang ke dia kalo kamu udah tau semuanya.
            MAKASIH YAA udah mau buka ini ya walapun ga sebagus punya orang-orang tapi setidaknya aku dah usahain mencoba yang terbaik.
            SELAMAT YAA kamu udah di akhir dari prjalanan 3 tahun di sma ini kamu udah ngerasain jadi utas, aud, dan yang paling gong nya jadi AGIT, 
            HEBAT kamu bisa melewati rintangan tantangan selama ini habis ini lanjut mana ? kemanapun kamu mau melangkah semoga dipermudah ya aminnn
            
            HAI Kaks HACKER 
            Kalau diingat-ingat, awal kita kenal tuh lucu banget ya. Berawal dari aku iseng main TikTok, lihat kamu live, terus aku ngomen.
             Eh, ternyata kamu kakak kelasku, dan ternyata kita satu kontingen pas classmeet.
              Padahal aku pakai akun fake, lho! Tapi kamu bisa tau itu aku. Hebat banget, makanya aku manggil kamu "Hacker".

            Kamu tuh orangnya pendek (kayaknya 150 cm ya?), lucu banget. Apalagi kalau lagi bingung, ekspresinya suka ngangenin. Kamu juga kalau panik tuh lucu.
             Kayak waktu hari jadi Gunungkidul, aku lagi nonton Lorenza pakai outfit tukang bangunan, terus aku kabarin kamu. Eh kamu malah ikut nonton di sana. Untung aja nggak ketemu!
             Tapi malah pas bubaran, motormu macet di parkiran. Tukang parkirnya mabuk, kamu takut banget. Ujung-ujungnya aku ke sana, dan cuma bisa nge-starter motornya sekali doang motornya nyala. 
             Emang ya, orangnya lucu, pendek, imut, dan menggemaskan.

             Kamu tau nggak? guru gurunya tau dari mana kalau kita deket. banyak yang nyindir, ngirim vid tiktok mu ga cuma temen ku guru juga ada yang nyindir,ngirim.
              Ada juga yang tau nya kalau kita ada ??,  apalagi pas kemarin kebetulan kita sama sama uplod story dengan backsound yang sama awal nya aku ga tau tapi ada guru yang ngirimin story.
              dan memberi komentar. ga percaya chat ada ss an nya ini.

              udah ya nanti aku tambah suka/cinta wes ya bay makasih sudah mau meluangkan waktu thanks yaaaaaaaaaaaaaaa oiya 
              aku buat ini bukan untuk apa apa

              Tapi lewat kertas ini, aku mau bilang: saat ini kamu udah lewatin setengah dari proses AGIT dari TKA, asas semester 1, SENAM DRAMA kamu hebat fir tinggal beberapa langkah lagi kamu lulus
              SENAM mu sih wow ya keren AMPUNN banget dah kalo kata gua asik gua ga tuh. besok kalo dah lulus jangan lupa ya sama smada (aku gpp kalo mau dilupain) jangan lupa sama temen-temen mu 
              jangan kangen sama smada (bukan gw) yaaa jangan takut mencoba ya. dan aku salut sama kamu diantara main mu sama orang-orang non-muslim, ga pakai krudung kamu tetap pakai 
              menandakan kamu orangnya menjaga banget aurat mu pertahanin ya kamu lebih cantik kalo krudungan kok yakin A1 #wanitaidaman 
              
              dan Kamu harus semangat terus ya, Kak Hacker. Berjuang buat masa depanmu, buat orang tuamu, dan buat keluargamu.
               Kejar karir impianmu. Doakan usahamu, usahakan doamu. Banyak kok orang baik di sekitarmu.

               Oh iya, sering-sering live TikTok ya! Nanti kalau aku masuk pakai akun fake, jangan disapa ya.
                Cukup panggil aku "Hacker" aja, itu nama samaranku. Dan jangan lupa, sering-sering up story juga. 💖

            Selamat, ini adalah ujung akhir dari kejutan kecil ini. Semoga kamu suka ya! (sama hadiahnyaa)`;

            typeWriter(document.getElementById("finalTypedText"), pesanPanjang, 50);
          }
        });
      }, 5000); // Jeda 5 detik sebelum ganti ke kertas baru

    } else {
      Swal.fire({ 
        icon: "error", 
        title: "Salah", 
        text: "Coba lagi, petunjuk: 'aku akan tetap ... kamu'", 
        background: "#0a0a0a", 
        color: "#ff69b4" 
      });
    }
  });

}; // <--- INI KURUNG KURAWAL PENUTUP ANIMASI TIMELINE, JANGAN SAMPAI TERHAPUS
