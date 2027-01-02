const intro = document.getElementById('intro');
const closeIntro = () => {
  intro.classList.add('hide');
  document.body.classList.remove('intro-active');
  window.setTimeout(() => intro.remove(), 900);
};
document.body.classList.add('intro-active');
document.getElementById('enterBtn').addEventListener('click', closeIntro);
document.getElementById('skipBtn').addEventListener('click', closeIntro);
window.setTimeout(() => { if (document.getElementById('intro')) closeIntro(); }, 7500);
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

// XI WARRIORS INTRO CONTROL

document.addEventListener("DOMContentLoaded", function () {
    const intro = document.getElementById("xw-intro");
    const enterButton = document.getElementById("xw-enter");

    if (!intro || !enterButton) return;

    function closeWarriorsIntro() {
        intro.classList.add("xw-hide");
    }

    enterButton.addEventListener("click", closeWarriorsIntro);

    // Automatically enter the website after 7 seconds
    setTimeout(closeWarriorsIntro, 7000);
});

