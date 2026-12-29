/* Sizes and prices are in lam-prices-data.js, which is generated from src/data/prices.json on every build. */

/* ===================== no need to edit below ===================== */
(function () {
	function sizes(slug) {
		var v = LAM_MACHINES[slug];
		if (!v) return [];
		return typeof v === 'string' ? (LAM_SIZE_SETS[v] || []) : v;
	}

	/* the INR amount stays on the element, so the currency selector can convert it */
	function money(p) { var n = p.replace(/\D/g, ''); return '<data data-inr="' + n + '" value="' + n + '">' + p + '</data>'; }

	/* Sizes are written as "42 inch (1066.8 mm)" */
	function inch(t) { return t.replace(/\s*inch.*$/i, ''); }
	function mm(t) { return (t.match(/([\d.]+)\s*mm/i) || ['', ''])[1]; }

	/* Cards: one price only, for the first size in the list */
	document.querySelectorAll('[data-lam-price]').forEach(function (el) {
		if (el.closest('.product-single-price')) return;
		var list = sizes(el.getAttribute('data-lam-price'));
		if (!list.length) { el.textContent = 'Price on Request'; el.classList.add('lam-price-request'); return; }
		var size = inch(list[0][0]) + ' inch', price = list[0][1];
		el.innerHTML = '<span class="lam-card-size"><i class="fa-solid fa-ruler-horizontal"></i> Size: ' + size + '</span>' +
			'<span class="lam-card-price">' + money(price) + '</span>';
		el.classList.remove('lam-price-request');
		el.classList.add('lam-price-card');
	});

	/* Products page: every size in inch and mm with its price */
	document.querySelectorAll('[data-lam-all-sizes]').forEach(function (el) {
		var list = sizes(el.getAttribute('data-lam-all-sizes'));
		if (!list.length) return;
		el.innerHTML = list.map(function (r) {
			return '<span class="lam-pt-size"><b>' + inch(r[0]) + ' inch</b><span>' + mm(r[0]) + ' mm</span><strong>' + money(r[1]) + '</strong></span>';
		}).join('');
	});

	/* Technical Specification tab: available sizes */
	document.querySelectorAll('[data-lam-spec-sizes]').forEach(function (el) {
		var list = sizes(el.getAttribute('data-lam-spec-sizes'));
		if (list.length) el.textContent = list.map(function (r) { return inch(r[0]); }).join(' / ') + ' inch (' + list.map(function (r) { return mm(r[0]); }).join(' / ') + ' mm)';
	});

	/* Machine page: size buttons + price + table + WhatsApp */
	document.querySelectorAll('[data-lam-sizes]').forEach(function (box) {
		var slug = box.getAttribute('data-lam-sizes');
		var list = sizes(slug);
		var priceEl = document.querySelector('.product-single-price [data-lam-price]');
		var sizeEl = document.querySelector('.product-single-price .lam-price-size');
		var h1 = document.querySelector('.product-single-title h1');
		var name = h1 ? h1.getAttribute('data-machine') || h1.textContent : '';
		if (!list.length) {
			box.style.display = 'none';
			if (priceEl) priceEl.textContent = 'Price on Request';
			return;
		}
		var opts = box.querySelector('.lam-size-options');
		var table = box.querySelector('.lam-size-table'); /* always shows the chosen size; the first one to begin with */
		var body = table.querySelector('tbody');
		opts.innerHTML = body.innerHTML = ''; /* the page already holds them for visitors without JavaScript */
		list.forEach(function (row, i) {
			var b = document.createElement('button');
			b.type = 'button';
			b.innerHTML = '<span>' + inch(row[0]) + ' inch</span><small>' + mm(row[0]) + ' mm</small><b>' + money(row[1]) + '</b>';
			b.addEventListener('click', function () { select(i); });
			opts.appendChild(b);
			var tr = document.createElement('tr');
			tr.innerHTML = '<td>' + row[0] + '</td><td>' + money(row[1]) + '</td>';

			body.appendChild(tr);
		});
		function select(i) {
			opts.querySelectorAll('button').forEach(function (b, j) { b.classList.toggle('active', i === j); });
			body.querySelectorAll('tr').forEach(function (r, j) { r.classList.toggle('active', i === j); r.hidden = i !== j; });
			if (priceEl) priceEl.innerHTML = money(list[i][1]);
			if (sizeEl) sizeEl.textContent = 'Size: ' + list[i][0];
			/* every WhatsApp link on the page opens with this machine, size and price already typed */
			var wa = 'https://wa.me/' + LAM_WHATSAPP + '?text=' + encodeURIComponent('Hello Mohindra Mechanical Works,\nI want to enquire about this machine:\n\n' +
				'Machine: ' + name.trim() + '\nSize: ' + list[i][0] + '\nPrice: ' + list[i][1] + '\n\nPlease share the best price and details.');
			document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) { if (!a.closest('.lam-enq-msg')) a.href = wa; });
			document.dispatchEvent(new Event('lam:prices'));
		}
		table.hidden = false;
		select(0);
	});

	/* Machine pages without sizes: WhatsApp still opens with the machine's name typed */
	var title = document.querySelector('.product-single-title h1');
	if (title && !document.querySelector('[data-lam-sizes]')) {
		var link = 'https://wa.me/' + LAM_WHATSAPP + '?text=' + encodeURIComponent('Hello Mohindra Mechanical Works,\nI want to enquire about this machine:\n\nMachine: ' +
			(title.getAttribute('data-machine') || title.textContent).trim() + '\n\nPlease share the details.');
		document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) { if (!a.closest('.lam-enq-msg')) a.href = link; });
	}
})();
