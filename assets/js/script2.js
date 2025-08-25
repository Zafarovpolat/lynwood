const productSwiper = new Swiper('.product__slider', {
    loop: true,
    navigation: {
        nextEl: '.product__next',
        prevEl: '.product__prev',
    },
    speed: 500,
    slidesPerView: 1,
});

// Sync thumbnail clicks with main slider
document.querySelectorAll('.product__img').forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        productSwiper.slideToLoop(index);
    });
});