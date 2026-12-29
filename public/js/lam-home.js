/* Home: one auto-sliding row per machine category (3 visible on desktop) */
(function () {
	if (typeof Swiper === 'undefined') return;
	document.querySelectorAll('.lam-cat-slider').forEach(function (box, i) {
		new Swiper(box.querySelector('.swiper'), {
			slidesPerView: 1,
			spaceBetween: 24,
			speed: 900,
			rewind: true,
			autoplay: { delay: 3000 + i * 400, disableOnInteraction: false, pauseOnMouseEnter: true },
			pagination: { el: box.querySelector('.lam-cat-pagination'), clickable: true },
			navigation: { nextEl: box.querySelector('.lam-next'), prevEl: box.querySelector('.lam-prev') },
			/* rows with a fixed main card have one column less for the slider */
			breakpoints: box.closest('.lam-cat-row') ? { 992: { slidesPerView: 2 } } : { 576: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }
		});
	});
})();
