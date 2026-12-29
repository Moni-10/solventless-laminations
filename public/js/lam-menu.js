/* Our Machines dropdown: hover a category on the left to show its machines on the right */
(function () {
	document.querySelectorAll('.lam-tree-box').forEach(function (box) {
		var tabs = box.querySelectorAll('.lam-tab');
		var panels = box.querySelectorAll('.lam-tree-main');
		function show(i) {
			tabs.forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-lam-tab') === String(i)); });
			panels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-lam-panel') === String(i)); });
		}
		tabs.forEach(function (t) {
			t.addEventListener('mouseenter', function () { show(t.getAttribute('data-lam-tab')); });
			t.addEventListener('focus', function () { show(t.getAttribute('data-lam-tab')); });
		});
	});
})();

/* Mobile menu: show the sub categories first, the arrow opens their machines */
(function () {
	var groups = [];
	document.querySelectorAll('.slicknav_menu .lam-tree-items').forEach(function (list, i) {
		var box = list.parentElement, head = list.previousElementSibling;
		var link = head && head.querySelector('a'), items = list.querySelectorAll('a');
		if (!link) return;
		/* A sub category whose only machine is its own page needs no list */
		if (items.length === 1 && items[0].getAttribute('href') === link.getAttribute('href')) { list.hidden = true; return; }
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'lam-acc-btn';
		btn.innerHTML = '<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
		btn.setAttribute('aria-label', 'Show machines: ' + link.textContent.trim());
		list.id = 'lamAcc' + i;
		btn.setAttribute('aria-controls', list.id);
		head.classList.add('lam-acc-head');
		head.appendChild(btn);
		var g = { set: function (open) { list.hidden = !open; box.classList.toggle('lam-acc-open', open); btn.setAttribute('aria-expanded', open); } };
		groups.push(g);
		g.set(false);
		btn.addEventListener('click', function (e) {
			e.stopPropagation();
			var open = list.hidden;
			groups.forEach(function (x) { x.set(x === g && open); });
		});
	});
})();
