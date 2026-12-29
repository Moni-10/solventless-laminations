/* "Enquire Now" buttons: open the enquiry form in a popup with the machine's photo and name filled in.
   Without this script the buttons simply go to the contact page. */
(function () {
	/* Photo shown for each machine in the popup */
	var IMAGES = {
		"Solventless Lamination Machine": "/img/machine/mohindra-solventless-lamination-machine.webp?v=5",
		"ECO-Solventless Lamination Machine": "/img/machine/eco-solventless-lamination-machine.webp?v=5",
		"Solvent Free Lamination Machine": "/img/machine/solvent-free-lamination-machine.webp?v=5",
		"Combi Lamination Machine": "/img/machine/combi-lamination-machine.webp?v=5",
		"Automatic Combi Lamination Machine": "/img/machine/automatic-combi-lamination-machine.webp?v=5",
		"Automatic ECO Solventless Lamination Machine": "/img/machine/automatic-eco-solventless-lamination-machine.webp?v=5",
		"Automatic Free Solventless Lamination Machine": "/img/machine/automatic-free-solventless-lamination-machine.webp?v=5",
		"Automatic Solventless Lamination Machine": "/img/machine/automatic-solventless-lamination-machine.webp?v=5",
		"Compact ECO Solventless Lamination Machine": "/img/machine/compact-eco-solventless-lamination-machine.webp?v=5",
		"ECO Solvent Free Lamination Machine": "/img/machine/eco-solvent-free-lamination-machine.webp?v=5",
		"Gutkha Paper Lamination Machine": "/img/machine/gutkha-paper-lamination-machine.webp?v=5",
		"High Speed Combi Lamination Machine": "/img/machine/high-speed-combi-lamination-machine.webp?v=5",
		"Mohindra Combi Lamination Machine": "/img/machine/mohindra-combi-lamination-machine.webp?v=5",
		"Mohindra ECO Solventless Lamination Machine": "/img/machine/mohindra-eco-solventless-lamination-machine.webp?v=5",
		"Mohindra Solvent Free Lamination Machine": "/img/machine/mohindra-solvent-free-lamination-machine.webp?v=5",
		"Mohindra Solventless Lamination Machine": "/img/machine/mohindra-solventless-lamination-machine.webp?v=5",
		"Pan Masala Paper Lamination Machine": "/img/machine/pan-masala-paper-lamination-machine.webp?v=5",
		"Registered Lamination Machine": "/img/machine/registered-lamination-machine.webp?v=5",
		"Automatic Registered Lamination Machine": "/img/machine/automatic-registered-lamination-machine.webp?v=5",
		"Mohindra Registered Lamination Machine": "/img/machine/mohindra-registered-lamination-machine.webp?v=5",
		"Industrial Registered Lamination Machine": "/img/machine/industrial-registered-lamination-machine.webp?v=5",
		"High Speed Registered Lamination Machine": "/img/machine/high-speed-registered-lamination-machine.webp?v=5",
		"Solvent Based and Solventless Combi Lamination Machine": "/img/machine/solvent-based-and-solventless-combi-lamination-machine.webp?v=5",
		"Solvent Based Combi Lamination Machine": "/img/machine/solvent-based-combi-lamination-machine.webp?v=5",
		"Solventless Combi Lamination Machine": "/img/machine/solventless-combi-lamination-machine.webp?v=5"
	};
	var FORM = "<form id=\"lamEnquiryModal\" class=\"lam-enq\" action=\"/enquiry.php\" method=\"post\">\n<div class=\"lam-enq-field\"><label for=\"enqm-name\">Full Name*<\/label><div class=\"lam-enq-box\"><i class=\"fa-solid fa-user\"><\/i><input id=\"enqm-name\" name=\"name\" type=\"text\" placeholder=\"Your name\" autocomplete=\"name\" maxlength=\"150\" required><\/div><\/div>\n<div class=\"lam-enq-field\"><label for=\"enqm-email\">Email ID*<\/label><div class=\"lam-enq-box\"><i class=\"fa-solid fa-envelope\"><\/i><input id=\"enqm-email\" name=\"email\" type=\"email\" placeholder=\"you@company.com\" autocomplete=\"email\" maxlength=\"150\" required><\/div><\/div>\n<div class=\"lam-enq-field\"><label for=\"enqm-company\">Company Name<\/label><div class=\"lam-enq-box\"><i class=\"fa-solid fa-building\"><\/i><input id=\"enqm-company\" name=\"company\" type=\"text\" placeholder=\"Company name\" autocomplete=\"organization\" maxlength=\"150\"><\/div><\/div>\n<div class=\"lam-enq-field\"><label for=\"enqm-phone\">Mobile Number*<\/label><div class=\"lam-enq-box lam-enq-phone\"><span class=\"lam-enq-code\"><img class=\"lam-enq-flag\" src=\"/img/flags/in.png\" alt=\"India flag\" title=\"India flag\" width=\"24\" height=\"16\"><span class=\"lam-enq-dial\">+91<\/span><i class=\"fa-solid fa-chevron-down\"><\/i><select name=\"code\" aria-label=\"Country code\"><option value=\"+91\" data-flag=\"in\">India (+91)<\/option><option value=\"+880\" data-flag=\"bd\">Bangladesh (+880)<\/option><option value=\"+977\" data-flag=\"np\">Nepal (+977)<\/option><option value=\"+94\" data-flag=\"lk\">Sri Lanka (+94)<\/option><option value=\"+971\" data-flag=\"ae\">UAE (+971)<\/option><option value=\"+966\" data-flag=\"sa\">Saudi Arabia (+966)<\/option><option value=\"+254\" data-flag=\"ke\">Kenya (+254)<\/option><option value=\"+234\" data-flag=\"ng\">Nigeria (+234)<\/option><option value=\"+27\" data-flag=\"za\">South Africa (+27)<\/option><option value=\"+255\" data-flag=\"tz\">Tanzania (+255)<\/option><option value=\"+20\" data-flag=\"eg\">Egypt (+20)<\/option><option value=\"+62\" data-flag=\"id\">Indonesia (+62)<\/option><option value=\"+84\" data-flag=\"vn\">Vietnam (+84)<\/option><option value=\"+66\" data-flag=\"th\">Thailand (+66)<\/option><option value=\"+60\" data-flag=\"my\">Malaysia (+60)<\/option><option value=\"+90\" data-flag=\"tr\">Turkey (+90)<\/option><option value=\"+1\" data-flag=\"us\">USA (+1)<\/option><option value=\"+44\" data-flag=\"gb\">United Kingdom (+44)<\/option><\/select><\/span><input id=\"enqm-phone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" placeholder=\"Mobile number\" autocomplete=\"tel-national\" pattern=\"[0-9][0-9 \\-]{5,18}\" title=\"Please enter a valid mobile number\" required><\/div><\/div>\n<div class=\"lam-enq-field\"><label for=\"enqm-machine\">Machine<\/label><div class=\"lam-enq-box\"><i class=\"fa-solid fa-gears\"><\/i><select id=\"enqm-machine\" name=\"machine\"><option value=\"\">Select Product / Machine<\/option><option value=\"Solventless Lamination Machine\">Solventless Lamination Machine<\/option><option value=\"ECO-Solventless Lamination Machine\">ECO-Solventless Lamination Machine<\/option><option value=\"Combi Lamination Machine\">Combi Lamination Machine<\/option><optgroup label=\"Solvent Free\"><option value=\"Gutkha Paper Lamination Machine\">Gutkha Paper Lamination Machine<\/option><option value=\"Pan Masala Paper Lamination Machine\">Pan Masala Paper Lamination Machine<\/option><option value=\"Solvent Free Lamination Machine\">Solvent Free Lamination Machine<\/option><option value=\"Mohindra Solventless Lamination Machine\">Mohindra Solventless Lamination Machine<\/option><option value=\"Mohindra Solvent Free Lamination Machine\">Mohindra Solvent Free Lamination Machine<\/option><option value=\"Automatic Solventless Lamination Machine\">Automatic Solventless Lamination Machine<\/option><option value=\"Automatic Free Solventless Lamination Machine\">Automatic Free Solventless Lamination Machine<\/option><\/optgroup><optgroup label=\"Combi\"><option value=\"Mohindra Combi Lamination Machine\">Mohindra Combi Lamination Machine<\/option><option value=\"Automatic Combi Lamination Machine\">Automatic Combi Lamination Machine<\/option><option value=\"High Speed Combi Lamination Machine\">High Speed Combi Lamination Machine<\/option><option value=\"Solventless Combi Lamination Machine\">Solventless Combi Lamination Machine<\/option><option value=\"Solvent Based Combi Lamination Machine\">Solvent Based Combi Lamination Machine<\/option><option value=\"Solvent Based and Solventless Combi Lamination Machine\">Solvent Based and Solventless Combi Lamination Machine<\/option><\/optgroup><optgroup label=\"Registered\"><option value=\"Registered Lamination Machine\">Registered Lamination Machine<\/option><option value=\"Automatic Registered Lamination Machine\">Automatic Registered Lamination Machine<\/option><option value=\"Mohindra Registered Lamination Machine\">Mohindra Registered Lamination Machine<\/option><option value=\"Industrial Registered Lamination Machine\">Industrial Registered Lamination Machine<\/option><option value=\"High Speed Registered Lamination Machine\">High Speed Registered Lamination Machine<\/option><\/optgroup><optgroup label=\"ECO-Solventless\"><option value=\"Mohindra ECO Solventless Lamination Machine\">Mohindra ECO Solventless Lamination Machine<\/option><option value=\"Compact ECO Solventless Lamination Machine\">Compact ECO Solventless Lamination Machine<\/option><option value=\"Automatic ECO Solventless Lamination Machine\">Automatic ECO Solventless Lamination Machine<\/option><option value=\"ECO Solvent Free Lamination Machine\">ECO Solvent Free Lamination Machine<\/option><\/optgroup><option value=\"Other\">Other<\/option><\/select><i class=\"fa-solid fa-chevron-down lam-enq-arrow\"><\/i><\/div><\/div>\n<div class=\"lam-enq-field\"><label for=\"enqm-location\">Location<\/label><div class=\"lam-enq-box\"><i class=\"fa-solid fa-location-dot\"><\/i><input id=\"enqm-location\" name=\"location\" type=\"text\" placeholder=\"City, Country\" maxlength=\"150\"><\/div><\/div>\n<div class=\"lam-enq-field lam-enq-full\"><label for=\"enqm-message\">Message<\/label><div class=\"lam-enq-box lam-enq-area\"><i class=\"fa-regular fa-comment\"><\/i><textarea id=\"enqm-message\" name=\"message\" rows=\"4\" maxlength=\"3000\" placeholder=\"Material, web width, speed, number of colours...\"><\/textarea><\/div><\/div>\n<input type=\"text\" name=\"website\" class=\"lam-enq-hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\">\n<button type=\"submit\" class=\"lam-enq-full\"><i class=\"fa-solid fa-paper-plane\"><\/i> Send Enquiry<\/button>\n<div class=\"lam-enq-msg lam-enq-full\" role=\"status\"><\/div>\n<\/form>";

	if (typeof lamEnquiryInit !== 'function' || !window.HTMLDialogElement) return;
	var box, form, pic, title, sizes, size, price, priceText, rows = [];

	function build() {
		box = document.createElement('dialog');
		box.className = 'lam-modal';
		box.setAttribute('aria-labelledby', 'lamModalTitle');
		box.setAttribute('data-lenis-prevent', '');
		box.innerHTML = '<div class="lam-modal-in"><button type="button" class="lam-modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>' +
			'<div class="lam-modal-side"><img alt="Lamination Machine" title="Lamination Machine"><div><span>Enquiry For</span><h2 id="lamModalTitle"></h2>' +
			'<div class="lam-modal-size" hidden><label for="enqm-size">Size</label><select id="enqm-size" name="size" form="lamEnquiryModal"></select>' +
			'<p>Price: <strong></strong></p><input type="hidden" name="price" form="lamEnquiryModal"></div>' +
			'<a href="tel:+919988440777" title="Call Mohindra Mechanical Works"><i class="fa-solid fa-phone"></i> +91 99884 40777</a>' +
			'<a href="mailto:info@mohindraroto.com" title="Email Mohindra Mechanical Works"><i class="fa-solid fa-envelope"></i> info@mohindraroto.com</a></div></div>' +
			'<div class="lam-modal-form">' + FORM + '</div></div>';
		document.body.appendChild(box);
		form = box.querySelector('form'); pic = box.querySelector('.lam-modal-side img'); title = box.querySelector('h2');
		sizes = box.querySelector('.lam-modal-size'); size = sizes.querySelector('select');
		price = sizes.querySelector('input'); priceText = sizes.querySelector('strong');
		size.addEventListener('change', showPrice);
		lamEnquiryInit(form);
		form.elements.machine.addEventListener('change', function () { show(this.value); showSizes(this.value, 0); });
		/* after a successful enquiry the form resets: keep the same machine and size selected */
		form.addEventListener('reset', function () { var m = form.elements.machine.value, i = size.selectedIndex; setTimeout(function () { form.elements.machine.value = m; size.selectedIndex = i; }, 0); });
		box.querySelector('.lam-modal-close').addEventListener('click', function () { box.close(); });
		box.addEventListener('mousedown', function (e) { if (e.target === box) box.close(); });
		box.addEventListener('close', function () { document.documentElement.classList.remove('lam-modal-open'); });
	}

	function show(name, src) {
		title.textContent = name && name !== 'Other' ? name : 'Lamination Machine';
		pic.src = src || IMAGES[name] || IMAGES['Solventless Lamination Machine'];
		pic.alt = pic.title = title.textContent;
	}

	/* Sizes and prices come from lam-prices.js; pages without that file show no size */
	function showSizes(name, index) {
		var v = typeof LAM_MACHINES === 'undefined' ? null : LAM_MACHINES[name.toLowerCase().replace(/[^a-z0-9]+/g, '-')];
		rows = (typeof v === 'string' ? LAM_SIZE_SETS[v] : v) || [];
		size.innerHTML = '';
		rows.forEach(function (r) { size.add(new Option(r[0], r[0])); });
		sizes.hidden = size.disabled = price.disabled = !rows.length;
		if (rows.length) { size.selectedIndex = rows[index] ? index : 0; showPrice(); }
	}
	function showPrice() {
		price.value = priceText.textContent = rows[size.selectedIndex][1];
	}

	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('a.lam-enquire, .lam-product-btns a.lam-btn-gold, .lam-footer-cta a.lam-btn-gold, a.lam-side-mail');
		if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
		var card = a.closest('.product-item, .lam-pt-card'), name, img;
		if (card) {
			name = card.querySelector('.product-item-title, h2'); img = card.querySelector('.product-item-image img, .lam-pt-photo img');
		} else {
			name = document.querySelector('.product-single-title h1'); img = document.querySelector('.product-single-image-item img');
		}
		e.preventDefault();
		if (!box) build();
		name = name ? name.getAttribute('data-machine') || name.textContent.trim() : ''; /* data-machine: set when the heading says more than the machine's name */
		form.elements.machine.value = name;
		if (form.elements.machine.selectedIndex < 0) { form.elements.machine.value = ''; name = ''; img = null; }
		form.querySelector('.lam-enq-msg').textContent = '';
		show(name, img && img.getAttribute('src'));
		/* on a product page start with the size chosen there */
		showSizes(name, card ? 0 : [].findIndex.call(document.querySelectorAll('.lam-size-options button'), function (b) { return b.classList.contains('active'); }));
		document.documentElement.classList.add('lam-modal-open');
		box.showModal();
		box.scrollTop = 0;
	});
})();
