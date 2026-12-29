(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* SmoothScroll */
	const lenis = new Lenis({ autoRaf: true, wheelMultiplier: 1.5, touchMultiplier: 1.5 });

	/* Preloader Effect */
	$window.on('load', function(){
		$(".preloader").fadeOut(600);
	});

	/* Sticky Header */	
	if($('.active-sticky-header').length){
		$window.on('resize', function(){
			setHeaderHeight();
		});

		function setHeaderHeight(){
			/* Keep the full height reserved while the compact sticky bar is showing */
			if($('header.active-sticky-header .header-sticky').hasClass('active')){ return; }
	 		$("header.active-sticky-header").css("height", $('header.active-sticky-header .header-sticky').outerHeight());
		}	
	
		$window.on("scroll", function() {
			var fromTop = $(window).scrollTop();
			setHeaderHeight();
			var headerHeight = $('header.active-sticky-header .header-sticky').outerHeight()
			$("header.active-sticky-header .header-sticky").toggleClass("hide", (fromTop > headerHeight + 100));
			$("header.active-sticky-header .header-sticky").toggleClass("active", (fromTop > 600));
		});
	}	
	
	/* Slick Menu JS */
	$('#menu').slicknav({
		label : '',
		allowParentLinks : true,
		prependTo : '.responsive-menu'
	});
	$('.slicknav_btn').attr('aria-label', 'Menu');
	$('.responsive-menu .slicknav_nav').attr('data-lenis-prevent', '');

	/* Phones: shrink the machine description headings until they fit on one line */
	function lamFitHeadings() {
		document.querySelectorAll('.lam-desc h2, .lam-desc h3, .lam-desc .lam-desc-sub').forEach(function (el) {
			if (el.closest('.lam-cb')) return; /* these pages keep one heading size */
			el.style.fontSize = el.style.whiteSpace = '';
			if (window.innerWidth > 767 || !el.clientWidth) return;
			var size = parseFloat(getComputedStyle(el).fontSize), min = 13;
			el.style.whiteSpace = 'nowrap';
			while (el.scrollWidth > el.clientWidth && size > min) { size -= 0.5; el.style.fontSize = size + 'px'; }
			if (el.scrollWidth > el.clientWidth) el.style.fontSize = el.style.whiteSpace = '';
		});
	}
	if (document.querySelector('.lam-desc')) {
		lamFitHeadings();
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(lamFitHeadings);
		$(window).on('resize', lamFitHeadings);
		$('button[data-bs-toggle="tab"]').on('shown.bs.tab', lamFitHeadings);
	}

	if($("a[href='#top']").length){
		$(document).on("click", "a[href='#top']", function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}

	/* Photos first: after the page has loaded, the photos further down are fetched in the background, four at a time from top to bottom,
	   so they are there before the visitor scrolls to them. Videos wait until this is done: on slow internet they would hold the photos up. */
	function lamPhotosFirst(done) {
		var net = navigator.connection || {};
		if (net.saveData) return done();
		var list = [].filter.call(document.images, function (i) { return i.loading === 'lazy' && !i.complete; }), busy = 0, ended = false;
		function next() {
			while (busy < 4 && list.length) one(list.shift());
			if (!busy && !list.length && !ended) { ended = true; done(); }
		}
		function one(img) {
			var over = false, timer;
			function end() { if (over) return; over = true; clearTimeout(timer); busy--; next(); }
			busy++;
			img.addEventListener('load', end); img.addEventListener('error', end);
			timer = setTimeout(end, 8000);
			img.loading = 'eager';
			if (img.complete) end();
		}
		next();
	}

	/* Videos: nothing is downloaded until the photos are there and the video is on the screen */
	$window.on('load', function () { lamPhotosFirst(function () {
		var videos = document.querySelectorAll('video[data-autoplay]');
		if (!videos.length || !window.IntersectionObserver) return;
		var seen = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				var v = e.target;
				if (e.isIntersecting) { v.muted = true; var p = v.play(); if (p) p.catch(function () {}); }
				else v.pause();
			});
		}, { threshold: 0.1 });
		var near = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (!e.isIntersecting) return;
				e.target.poster = e.target.getAttribute('data-poster');
				near.unobserve(e.target);
			});
		}, { rootMargin: '400px' });
		videos.forEach(function (v) { if (v.hasAttribute('data-poster')) near.observe(v); seen.observe(v); });
	}); });

	/* Category Item Slider JS */
	if ($('.category-item-slider').length) {
		const new_arrival_slider = new Swiper('.category-item-slider .swiper', {
			slidesPerView : 1,
			speed: 1200,
			spaceBetween: 24,
			loop: true,
			autoplay: {
				delay: 3500,
				disableOnInteraction: false,
			},
			pagination: {
				el: '.category-pagination',
				type: 'progressbar',
			},
			breakpoints: {
				576:{
					slidesPerView: 2,
				},
				992:{
					slidesPerView: 3,
				},
				1200:{
					slidesPerView: 4,
				},
			}
		});
	}
	
	/* Testimonial Slider JS */
	if ($('.testimonial-slider').length) {
		const testimonial_slider = new Swiper('.testimonial-slider .swiper', {
			slidesPerView : 1,
			speed: 2500,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			}
		});
	}

	/* Machine gallery: square sample photos get a soft blurred copy of themselves behind, so no white sides show */
	document.querySelectorAll('.product-single-image-item').forEach(function (gallery) {
		function fill(img) {
			if (img.tagName !== 'IMG' || !img.naturalWidth || img.naturalWidth / img.naturalHeight > 1.4) return;
			var figure = img.closest('figure');
			figure.style.setProperty('--photo', 'url("' + img.src + '")');
			figure.classList.add('lam-photo-fill');
		}
		gallery.addEventListener('load', function (e) { fill(e.target); }, true);
		gallery.querySelectorAll('img').forEach(fill);
	});

	/* Product Single Image Slider JS */
	// THUMBNAILS (below the photo): four whole photos, the scroll bar shows that there are more
	var thumbBox = document.querySelector('.product-single-image-slider'), thumbBar = null;
	if (thumbBox) {
		thumbBar = document.createElement('div');
		thumbBar.className = 'swiper-scrollbar';
		thumbBox.appendChild(thumbBar);
	}
	var swiperThumbs = new Swiper(".product-single-image-slider", {
		slidesPerView: 4,
		spaceBetween: 10,
		loop: false,
		scrollbar: thumbBar ? { el: thumbBar, draggable: true } : false,
		speed: 1000,
		watchSlidesProgress: true,
		slideToClickedSlide: true,
	});

	// MAIN IMAGE (RIGHT)
	// Galleries that have previous/next buttons also slide on their own
	var galleryNext = document.querySelector('.product-single-image-item .lam-gal-next');
	var galleryAuto = galleryNext && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var swiperMain = new Swiper(".product-single-image-item", {
		navigation: galleryNext ? { nextEl: galleryNext, prevEl: '.product-single-image-item .lam-gal-prev' } : false,
		autoplay: galleryAuto ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true } : false,
		spaceBetween: 0,
		slidesPerView: 1,
		loop: true,
		speed: 1000,
		thumbs: {
			swiper: swiperThumbs,
		},
	});

	
	/* Skill Bar */
	if ($('.skills-progress-bar').length) {
		$('.skills-progress-bar').waypoint(function() {
			$('.skillbar').each(function() {
				$(this).find('.count-bar').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '70%'
		});
	}

	/* Youtube Background Video JS */
	if ($('#youtubevideo').length) {
		var myPlayer = $("#youtubevideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, 1, {
                xPercent: -100,
                ease: Power2.out
            });
            tl.from(image, 1, {
                xPercent: 100,
                scale: 1,
                delay: -1,
                ease: Power2.out
            });
        });
    }

	/* Text Effect Animation */
	function initHeadingAnimation() {
		
		if (window.innerWidth < 768) return; /* phones: headings show at once, the letters are heavy to animate there */
		if($('.text-effect').length) {
			var textheading = $(".text-effect");

			if(textheading.length === 0) return; gsap.registerPlugin(SplitText); textheading.each(function(index, el) {
				
				el.split = new SplitText(el, { 
					type: "lines,words,chars",
					linesClass: "split-line"
				});
				
				if( $(el).hasClass('text-effect') ){
					gsap.set(el.split.chars, {
						opacity: .3,
						x: "-7",
					});
				}
				el.anim = gsap.to(el.split.chars, {
					scrollTrigger: {
						trigger: el,
						start: "top 92%",
						end: "top 60%",
						markers: false,
						scrub: 1,
					},

					x: "0",
					y: "0",
					opacity: 1,
					duration: .7,
					stagger: 0.2,
				});
			});
		}
		
		if ($('.text-anime-style-1').length) {
			let staggerAmount 	= 0.05,
				translateXValue = 0,
				delayValue 		= 0.5,
			   animatedTextElements = document.querySelectorAll('.text-anime-style-1');
			
			animatedTextElements.forEach((element) => {
				let animationSplitText = new SplitText(element, { type: "chars, words" });
					gsap.from(animationSplitText.words, {
					duration: 1,
					delay: delayValue,
					x: 20,
					autoAlpha: 0,
					stagger: staggerAmount,
					scrollTrigger: { trigger: element, start: "top 85%" },
					});
			});		
		}
		
		if ($('.text-anime-style-2').length) {				
			let	 staggerAmount 		= 0.03,
				 translateXValue	= 20,
				 delayValue 		= 0.1,
				 easeType 			= "power2.out",
				 animatedTextElements = document.querySelectorAll('.text-anime-style-2');
			
			animatedTextElements.forEach((element) => {
				let animationSplitText = new SplitText(element, { type: "chars, words" });
					gsap.from(animationSplitText.chars, {
						duration: 1,
						delay: delayValue,
						x: translateXValue,
						autoAlpha: 0,
						stagger: staggerAmount,
						ease: easeType,
						scrollTrigger: { trigger: element, start: "top 85%"},
					});
			});		
		}
		
		if ($('.text-anime-style-3').length) {		
			let	animatedTextElements = document.querySelectorAll('.text-anime-style-3');
			
			 animatedTextElements.forEach((element) => {
				//Reset if needed
				if (element.animation) {
					element.animation.progress(1).kill();
					element.split.revert();
				}

				element.split = new SplitText(element, {
					type: "lines,words,chars",
					linesClass: "split-line",
				});
				gsap.set(element, { perspective: 400 });

				gsap.set(element.split.chars, {
					opacity: 0,
					x: "50",
				});

				element.animation = gsap.to(element.split.chars, {
					scrollTrigger: { trigger: element,	start: "top 90%" },
					x: "0",
					y: "0",
					rotateX: "0",
					opacity: 1,
					duration: 1,
					ease: Back.easeOut,
					stagger: 0.02,
				});
			});		
		}
	}
	
	if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            initHeadingAnimation();
        });
    } else {
        window.addEventListener("load", initHeadingAnimation);
    }

	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 1024))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Contact form validation */
	var $contactform = $("#contactForm");
	if ($contactform.length) $contactform.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitForm();
		}
	});

	function submitForm(){
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: "form-process.php",
			data: $contactform.serialize(),
			success : function(text){
				if (text === "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
			}
		});
	}

	function formSuccess(){
		$contactform[0].reset();
		submitMSG(true, "Message Sent Successfully!")
	}

	function submitMSG(valid, msg){
		if(valid){
			var msgClasses = "h4 text-success";
		} else {
			var msgClasses = "h4 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Contact form validation end */

	/* Animated Wow Js */	
	new WOW({ mobile: false }).init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}
	
	/* product quantity Input Js */
	document.querySelectorAll(".qty-box").forEach(box => {
		const input = box.querySelector(".qty-input");

		box.querySelector(".plus").onclick = () =>
		input.value = String(+input.value + 1).padStart(2, "0");

		box.querySelector(".minus").onclick = () =>
		input.value = String(Math.max(1, +input.value - 1)).padStart(2, "0");
	});

	// Countdown Js
	const el = document.querySelector(".countdown");
	if (el) {
		const end = new Date(el.dataset.date).getTime();

		const t = setInterval(() => {
			const d = end - Date.now();

			if (d <= 0) {
				["days","hours","minutes","seconds"].forEach(id => {
					document.getElementById(id).textContent = "00";
				});
				return clearInterval(t);
			}

			const time = {
				days: Math.floor(d / (1000 * 60 * 60 * 24)),
				hours: Math.floor((d / (1000 * 60 * 60)) % 24),
				minutes: Math.floor((d / (1000 * 60)) % 60),
				seconds: Math.floor((d / 1000) % 60)
			};

			for (let key in time) {
				document.getElementById(key).textContent =
					String(time[key]).padStart(2, "0");
			}
		}, 1000);
	}
	
})(jQuery);