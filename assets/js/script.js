const swiper = new Swiper('.header__slider', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    speed: 1000,
});

document.querySelectorAll('.houses__slider').forEach((slider, index) => {
    new Swiper(slider, {
        loop: true,
        navigation: {
            nextEl: `.houses__card:nth-child(${index + 1}) .next`,
            prevEl: `.houses__card:nth-child(${index + 1}) .prev`,
        },
        speed: 500,
    });
});

document.querySelectorAll('.questions__item-content').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('hidden');
    });
});

const offersSwiper = new Swiper('.offers__slides', {
    loop: true,
    navigation: {
        nextEl: '.offers__next',
        prevEl: '.offers__prev',
    },
    speed: 500,
    spaceBetween: 20,
    slidesPerView: 1,
});