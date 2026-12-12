const logoWrapper = document.querySelector('.logo-wrapper');
const logoImage = document.getElementById('logoImage');

logoWrapper.addEventListener('mouseover', function() {
    logoImage.src = 'images/logo.gif';
});

logoWrapper.addEventListener('mouseout', function() {
    logoImage.src = 'images/logo.png';
});

// Highlight current page in navigation
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// Axolotl light switch (About page)
const axolotlSwitch = document.querySelector('.axolotl-switch');
if (axolotlSwitch) {
    const axolotlStage = document.querySelector('.axolotl-stage');
    const axolotlCaption = document.querySelector('.axolotl-caption');
    const axolotlCaptions = {
        off: 'Me, starting a new research question',
        on: 'Me, three weeks into debugging it'
    };

    axolotlSwitch.addEventListener('click', function() {
        const isDark = axolotlStage.classList.toggle('is-dark');
        axolotlSwitch.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        axolotlCaption.textContent = isDark ? axolotlCaptions.on : axolotlCaptions.off;
    });
}