document.addEventListener('DOMContentLoaded', function () {

    // ===== ELEMEN =====
    const introScreen = document.getElementById('intro-screen');
    const confessionScreen = document.getElementById('confession-screen');
    const resultScreen = document.getElementById('result-screen');

    const introTitle = document.getElementById('intro-title');
    const introSubtitle = document.getElementById('intro-subtitle');
    const startBtn = document.getElementById('start-btn');

    const namaPenerima = document.getElementById('nama-penerima');
    const typingText = document.getElementById('typing-text');
    const questionContainer = document.getElementById('question-container');
    const questionText = document.getElementById('question-text');

    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnBack = document.getElementById('btn-back');

    const resultTitle = document.getElementById('result-title');
    const resultMessage = document.getElementById('result-message');
    const resultExtra = document.getElementById('result-extra');

    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');

    const heartsBg = document.getElementById('hearts-bg');

    // ===== DATA =====
    const namaPacar = 'dhira'; // GANTI dengan nama pacarmu!
    const introText = 'Halo, ini untukmu...';
    const introSubText = 'Aku sudah lama menyimpan perasaan ini.';
    const confessionText =
        'Setiap hari bersamamu terasa istimewa. Senyummu, tawamu, caramu melihat dunia — semuanya membuatku jatuh cinta setiap saat. Aku tidak ingin kehilangan kesempatan untuk mengatakan ini...';
    const question = 'Maukah kamu menjadi pacarku? 💖';

    // ===== SET NAMA =====
    if (namaPenerima) namaPenerima.textContent = namaPacar;

    // ===== MUSIK =====
    let musicPlaying = false;
    bgMusic.volume = 0.4;

    musicToggle.addEventListener('click', function () {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🔇';
            musicPlaying = false;
        } else {
            bgMusic.play()
                .then(() => {
                    musicToggle.textContent = '🔊';
                    musicPlaying = true;
                })
                .catch(() => {
                    // Autoplay diblokir, tetap diam
                });
        }
    });

    // Coba autoplay (bisa gagal)
    bgMusic.play()
        .then(() => {
            musicToggle.textContent = '🔊';
            musicPlaying = true;
        })
        .catch(() => {});

    // ===== BACKGROUND HEARTS =====
    function createHearts() {
        const emojis = ['❤️', '💕', '💖', '💗', '🌸', '✨', '🌹'];
        for (let i = 0; i < 22; i++) {
            const span = document.createElement('span');
            span.className = 'heart-particle';
            span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            span.style.left = Math.random() * 100 + '%';
            span.style.fontSize = (16 + Math.random() * 24) + 'px';
            span.style.animationDuration = (12 + Math.random() * 18) + 's';
            span.style.animationDelay = (Math.random() * 20) + 's';
            heartsBg.appendChild(span);
        }
    }
    createHearts();

    // ===== TYPEWRITER INTRO =====
    let idx1 = 0,
        idx2 = 0;

    function typeIntro() {
        if (idx1 < introText.length) {
            introTitle.textContent += introText.charAt(idx1);
            idx1++;
            setTimeout(typeIntro, 70);
        } else {
            typeSubtitle();
        }
    }

    function typeSubtitle() {
        if (idx2 < introSubText.length) {
            introSubtitle.textContent += introSubText.charAt(idx2);
            idx2++;
            setTimeout(typeSubtitle, 40);
        } else {
            startBtn.classList.remove('hidden');
            startBtn.classList.add('fade-in');
        }
    }

    typeIntro();

    // ===== START BUTTON =====
    startBtn.addEventListener('click', function () {
        introScreen.classList.remove('active');
        introScreen.classList.add('hidden');
        confessionScreen.classList.remove('hidden');
        confessionScreen.classList.add('active');

        // Tampilkan typing confession
        typeConfession();
    });

    // ===== TYPEWRITER CONFESSION =====
    let confIdx = 0;
    let questionShown = false;

    function typeConfession() {
        if (confIdx < confessionText.length) {
            typingText.textContent += confessionText.charAt(confIdx);
            confIdx++;
            setTimeout(typeConfession, 25);
        } else if (!questionShown) {
            questionShown = true;
            // Tampilkan pertanyaan setelah jeda
            setTimeout(() => {
                questionContainer.classList.remove('hidden');
                questionText.textContent = question;
                // Scroll halus ke bawah
                questionContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 600);
        }
    }

    // ===== BUTTON YES =====
    btnYes.addEventListener('click', function () {
        // Efek konfetti sederhana
        launchConfetti();

        confessionScreen.classList.remove('active');
        confessionScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');
        resultScreen.classList.add('active');

        resultTitle.textContent = '💕 YEAAAY! 💕';
        resultMessage.textContent =
            `Aku sangat bahagia, ${namaPacar}! Terima kasih sudah mau menerima cintaku. Aku janji akan selalu menjagamu dan membuatmu tersenyum setiap hari. I LOVE YOU! ❤️`;
        resultExtra.textContent = '🌹💍💫';

        // Putar lagu lebih keras
        bgMusic.volume = 0.6;
        if (!musicPlaying) {
            bgMusic.play().catch(() => {});
            musicToggle.textContent = '🔊';
            musicPlaying = true;
        }

        btnBack.classList.remove('hidden');
    });

    // ===== BUTTON NO (KABUR) =====
    btnNo.addEventListener('mouseover', function (e) {
        // Kabur ke posisi acak di dalam viewport
        const maxX = window.innerWidth - 140;
        const maxY = window.innerHeight - 70;
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        btnNo.style.position = 'fixed';
        btnNo.style.left = x + 'px';
        btnNo.style.top = y + 'px';
        btnNo.style.zIndex = '999';
        btnNo.style.transition = 'left 0.2s ease, top 0.2s ease';
    });

    // Juga kabur saat diklik (antisipasi)
    btnNo.addEventListener('click', function (e) {
        const maxX = window.innerWidth - 140;
        const maxY = window.innerHeight - 70;
        btnNo.style.left = Math.random() * maxX + 'px';
        btnNo.style.top = Math.random() * maxY + 'px';
    });

    // ===== BUTTON BACK =====
    btnBack.addEventListener('click', function () {
        location.reload();
    });

    // ===== KONFETTI SEDERHANA =====
    function launchConfetti() {
        const colors = ['#e8436e', '#f8bbd0', '#ff6f91', '#ffd54f', '#81c784', '#64b5f6'];
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                        position: fixed;
                        width: ${6 + Math.random() * 8}px;
                        height: ${6 + Math.random() * 8}px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        left: ${Math.random() * 100}%;
                        top: -10px;
                        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                        z-index: 9999;
                        pointer-events: none;
                        transform: rotate(${Math.random() * 360}deg);
                        transition: none;
                    `;
            document.body.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const velocity = 300 + Math.random() * 600;
            const vx = Math.cos(angle) * velocity;
            const vy = 400 + Math.random() * 600;
            const startTime = performance.now();

            function animateConfetti(time) {
                const dt = (time - startTime) / 1000;
                const x = parseFloat(confetti.style.left) + vx * dt * 0.08;
                const y = -10 + vy * dt + 0.5 * 580 * dt * dt;
                confetti.style.left = x + '%';
                confetti.style.top = y + 'px';
                confetti.style.opacity = 1 - dt / 2.8;

                if (dt < 2.8 && y < window.innerHeight + 20) {
                    requestAnimationFrame(animateConfetti);
                } else {
                    confetti.remove();
                }
            }
            requestAnimationFrame(animateConfetti);
        }
    }

    // ===== RESIZE HANDLER UNTUK TOMBOL NO =====
    window.addEventListener('resize', function () {
        // Jika tombol No keluar layar, tarik kembali
        const rect = btnNo.getBoundingClientRect();
        if (rect.right > window.innerWidth || rect.bottom > window.innerHeight) {
            btnNo.style.left = Math.random() * (window.innerWidth - 140) + 'px';
            btnNo.style.top = Math.random() * (window.innerHeight - 70) + 'px';
        }
    });

    // ===== PREVENT DEFAULT UNTUK AUDIO =====
    document.addEventListener('click', function () {
        // Jika musik belum diputar dan tombol belum diklik, coba putar
        if (!musicPlaying) {
            bgMusic.play().catch(() => {});
        }
    }, { once: true });

    console.log('❤️ Website Confession siap! Ganti nama pacar di variable namaPacar ya!');
});