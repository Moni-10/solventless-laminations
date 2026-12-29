/* Machine enquiry form: emails through enquiry.php, offers WhatsApp if that fails */
var lamEnquiryCount = 0;
function lamEnquiryInit(form) {
	var uid = ++lamEnquiryCount;
	var WHATSAPP = '919988440777';
	var code = form.elements.code, btn = form.querySelector('button[type=submit]'), msg = form.querySelector('.lam-enq-msg');
	var label = btn.innerHTML;

	function flagName(o) { return o.text.replace(/\s*\(?\+[\d\s-]+\)?\s*/, '').trim() + ' flag'; }
	function showCode() {
		var o = code.options[code.selectedIndex], flag = form.querySelector('.lam-enq-flag');
		flag.src = '/img/flags/' + o.getAttribute('data-flag') + '.png';
		flag.alt = flag.title = flagName(o);
		form.querySelector('.lam-enq-dial').textContent = o.value;
	}
	code.addEventListener('change', showCode);
	form.addEventListener('reset', function () { setTimeout(showCode, 0); });
	showCode();

	/* Country list with flags. The original select stays in the form and holds the value. */
	(function () {
		var wrap = code.parentNode, opts = [].slice.call(code.options), at = 0, typed = '', timer;
		var b = document.createElement('button'), list = document.createElement('ul');
		b.type = 'button'; b.className = 'lam-code-btn';
		b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'lamCodeList' + uid);
		list.className = 'lam-code-list'; list.id = 'lamCodeList' + uid; list.hidden = true; list.tabIndex = -1;
		list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Country code'); list.setAttribute('data-lenis-prevent', '');
		opts.forEach(function (o, i) {
			var li = document.createElement('li'), img = document.createElement('img');
			li.id = 'lamCode' + uid + '-' + i; li.setAttribute('role', 'option');
			img.src = '/img/flags/' + o.getAttribute('data-flag') + '.png'; img.alt = img.title = flagName(o); img.width = 24; img.height = 16;
			li.appendChild(img); li.appendChild(document.createTextNode(o.text));
			li.addEventListener('click', function () { pick(i); });
			list.appendChild(li);
		});
		function mark(i) {
			at = Math.max(0, Math.min(opts.length - 1, i));
			[].forEach.call(list.children, function (li, k) {
				li.classList.toggle('active', k === at);
				li.setAttribute('aria-selected', k === code.selectedIndex ? 'true' : 'false');
			});
			var li = list.children[at];
			list.setAttribute('aria-activedescendant', li.id);
			if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
			else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
		}
		function open() { list.hidden = false; b.setAttribute('aria-expanded', 'true'); mark(code.selectedIndex); list.focus({ preventScroll: true }); }
		function close(back) { list.hidden = true; b.setAttribute('aria-expanded', 'false'); if (back) b.focus({ preventScroll: true }); }
		function pick(i) { code.selectedIndex = i; showCode(); name(); close(true); code.dispatchEvent(new Event('change')); }
		function name() { b.setAttribute('aria-label', 'Country code: ' + code.options[code.selectedIndex].text); }
		b.addEventListener('click', function () { if (list.hidden) open(); else close(true); });
		b.addEventListener('keydown', function (ev) { if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); open(); } });
		list.addEventListener('keydown', function (ev) {
			var k = ev.key;
			if (k === 'ArrowDown') mark(at + 1);
			else if (k === 'ArrowUp') mark(at - 1);
			else if (k === 'Home') mark(0);
			else if (k === 'End') mark(opts.length - 1);
			else if (k === 'Enter' || k === ' ') pick(at);
			else if (k === 'Escape') close(true);
			else if (k === 'Tab') { close(true); return; }
			else if (k.length === 1) {
				typed += k.toLowerCase(); clearTimeout(timer); timer = setTimeout(function () { typed = ''; }, 700);
				for (var i = 0; i < opts.length; i++) if (opts[i].text.toLowerCase().indexOf(typed) === 0) { mark(i); break; }
			} else return;
			ev.preventDefault();
		});
		document.addEventListener('click', function (ev) { if (!list.hidden && !wrap.contains(ev.target)) close(false); });
		form.addEventListener('reset', function () { setTimeout(name, 0); });
		wrap.classList.add('has-list'); wrap.appendChild(b); wrap.appendChild(list); name();
	})();

	function whatsapp() {
		var f = form.elements, t = 'New enquiry\nName: ' + f.name.value + '\nEmail: ' + f.email.value + '\nCompany: ' + f.company.value +
			'\nMobile: ' + f.code.value + ' ' + f.phone.value + '\nMachine: ' + f.machine.value +
			(f.size && f.size.value ? '\nSize: ' + f.size.value + '\nPrice: ' + f.price.value : '') + '\nLocation: ' + f.location.value + '\nMessage: ' + f.message.value;
		return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t);
	}

	function show(ok) {
		/* sent: the Thank You page. On this computer (no PHP) it opens too, marked as a test. */
		if (ok) { location.href = '/thank-you/'; return; }
		if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { location.href = '/thank-you/?test=1'; return; }
		msg.className = 'lam-enq-msg lam-enq-full bad';
		msg.textContent = 'Sorry, the enquiry could not be sent by email. ';
		var a = document.createElement('a');
		a.href = whatsapp(); a.target = '_blank'; a.rel = 'noopener';
		a.textContent = 'Send these details on WhatsApp';
		msg.appendChild(a);
	}

	/* Name, email and mobile are checked here with a message under the field. enquiry.php checks them again. */
	form.noValidate = true;
	var RULES = {
		name: function (v) {
			if (!v) return 'Please enter your full name';
			if (/[0-9]/.test(v)) return 'Name cannot contain numbers';
			if (!/^[\p{L}\p{M}][\p{L}\p{M} .,'’()-]+$/u.test(v)) return 'Please enter a valid name';
			return '';
		},
		email: function (v) {
			if (!v) return 'Please enter your email ID';
			if (!/^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(v)) return 'Please enter a valid email, e.g. name@company.com';
			return '';
		},
		phone: function (v) {
			if (!v) return 'Please enter your mobile number';
			if (/^(\d)\1+$/.test(v)) return 'Please enter a valid mobile number';
			if (code.value === '+91') return /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9';
			return /^\d{6,14}$/.test(v) ? '' : 'Please enter a valid mobile number (6 to 14 digits)';
		}
	};
	/* digits only, without a country code or leading 0 that was typed or filled in with it */
	function digits(v) {
		var plus = /^\s*(\+|00)/.test(v), d = v.replace(/\D/g, '').replace(/^00/, ''), dial = code.value.slice(1);
		if (plus && d.indexOf(dial) === 0) d = d.slice(dial.length);
		if (code.value === '+91') { if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2); if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1); }
		return d;
	}
	function check(key) {
		var el = form.elements[key], field = el.closest('.lam-enq-field'), err = field.querySelector('.lam-enq-error');
		el.value = key === 'phone' ? digits(el.value) : el.value.replace(/\s+/g, ' ').trim();
		var text = RULES[key](el.value);
		if (!err) {
			err = document.createElement('p'); err.className = 'lam-enq-error'; err.id = el.id + '-error'; err.setAttribute('role', 'alert');
			field.appendChild(err); el.setAttribute('aria-describedby', err.id);
		}
		err.textContent = text;
		field.classList.toggle('is-bad', !!text);
		el.setAttribute('aria-invalid', text ? 'true' : 'false');
		return !text;
	}
	function clear(key) {
		var el = form.elements[key], field = el.closest('.lam-enq-field'), err = field.querySelector('.lam-enq-error');
		field.classList.remove('is-bad'); el.removeAttribute('aria-invalid'); if (err) err.textContent = '';
	}
	Object.keys(RULES).forEach(function (key) {
		var el = form.elements[key];
		el.addEventListener('blur', function () { if (el.value) check(key); });
		el.addEventListener('input', function () {
			if (key === 'phone') { var ok = el.value.replace(/[^\d+ -]/g, ''); if (ok !== el.value) el.value = ok; }
			clear(key);
		});
	});
	code.addEventListener('change', function () { if (form.elements.phone.value) check('phone'); });
	form.addEventListener('reset', function () { Object.keys(RULES).forEach(clear); });

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		var bad = Object.keys(RULES).filter(function (key) { return !check(key); });
		if (bad.length) { msg.className = 'lam-enq-msg lam-enq-full'; msg.textContent = ''; form.elements[bad[0]].focus(); return; }
		btn.disabled = true; btn.textContent = 'Sending...'; msg.className = 'lam-enq-msg lam-enq-full'; msg.textContent = '';
		fetch('/enquiry.php', { method: 'POST', body: new FormData(form) })
			.then(function (r) { return r.json(); })
			.then(function (d) { show(d.ok === true); if (d.ok === true) form.reset(); })
			.catch(function () { show(false); })
			.then(function () { btn.disabled = false; btn.innerHTML = label; });
	});
}
(function () {
	var form = document.getElementById('lamEnquiry');
	if (form) lamEnquiryInit(form);
	var test = document.querySelector('.lam-ty-test');
	if (test && location.search === '?test=1') test.hidden = false;
})();
