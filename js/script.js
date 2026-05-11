'use strict';


/* =============================================
   MEMBERS CAROUSEL — зацикленная, авто 4с
   ============================================= */
function initMembersCarousel() {
    const carousel  = document.querySelector('.members__carousel');
    const track     = document.querySelector('.members__track');
    const prevBtn   = document.querySelector('.members__btn--prev');
    const nextBtn   = document.querySelector('.members__btn--next');
    const counter   = document.querySelector('.members__counter');
    const dotsWrap  = document.querySelector('.members__dots');

    if (!track || !carousel) return;

    const cards = Array.from(track.querySelectorAll('.members__card'));
    const TOTAL = cards.length;
    const GAP   = 32;
    let current = 0;
    let timer   = null;

    function getVisible() {
        const w = window.innerWidth;
        if (w >= 1025) return 3;
        if (w >= 768)  return 2;
        return 1;
    }

    function getSlides() {
        return Math.max(1, TOTAL - getVisible() + 1);
    }

    function setCardWidths() {
        const visible = getVisible();
        const totalW  = carousel.getBoundingClientRect().width;
        const cardW   = (totalW - (visible - 1) * GAP) / visible;
        cards.forEach(card => {
            card.style.width     = cardW + 'px';
            card.style.flexBasis = cardW + 'px';
        });
    }

    function buildDots() {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = '';
        for (let i = 0; i < getSlides(); i++) {
            const btn = document.createElement('button');
            btn.className = 'members__dot' + (i === current ? ' members__dot--active' : '');
            btn.setAttribute('aria-label', `Слайд ${i + 1}`);
            btn.addEventListener('click', () => { goTo(i); resetTimer(); });
            dotsWrap.appendChild(btn);
        }
    }

    function updateDots() {
        if (!dotsWrap) return;
        dotsWrap.querySelectorAll('.members__dot').forEach((dot, i) => {
            dot.classList.toggle('members__dot--active', i === current);
        });
    }

    function updateCounter() {
        if (!counter) return;
        counter.textContent = `${current + 1} / ${getSlides()}`;
    }

    function goTo(index) {
        const slides = getSlides();
        current = ((index % slides) + slides) % slides;
        const cardW = cards[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${current * (cardW + GAP)}px)`;
        updateDots();
        updateCounter();
    }

    function startTimer() {
        timer = setInterval(() => goTo(current + 1), 4000);
    }

    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            setCardWidths();
            buildDots();
            track.style.transition = 'none';
            goTo(0);
            requestAnimationFrame(() => {
                track.style.transition = '';
            });
        }, 100);
    });

    setCardWidths();
    buildDots();
    goTo(0);
    startTimer();
}

/* =============================================
   SCROLL FADE-IN ANIMATIONS
   ============================================= */
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.fade-in').forEach(el => el.classList.add('fade-in--visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in--visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* =============================================
   НАВЕШИВАЕМ КЛАССЫ ДЛЯ АНИМАЦИИ
   ============================================= */
function addFadeInClasses() {
    [
        ['.support__first-stage',  ''],
        ['.support__second-stage', 'fade-in--d1'],
        ['.stages__header',        ''],
        ['.stages__card:nth-child(1)', ''],
        ['.stages__card:nth-child(2)', 'fade-in--d1'],
        ['.stages__card:nth-child(3)', 'fade-in--d2'],
        ['.stages__card:nth-child(4)', 'fade-in--d3'],
        ['.members__header',           ''],
        ['.members__card:nth-child(1)', ''],
        ['.members__card:nth-child(2)', 'fade-in--d1'],
        ['.members__card:nth-child(3)', 'fade-in--d2'],
    ].forEach(([sel, delay]) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.classList.add('fade-in');
        if (delay) el.classList.add(delay);
    });
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    addFadeInClasses();
    initMembersCarousel();
    initScrollAnimations();
});
