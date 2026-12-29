/* Filters the machine cards on /products/ using ?q= from the menu search box */
(function () {
	var q = (new URLSearchParams(window.location.search).get('q') || '').trim().toLowerCase();
	if (!q) return;
	/* The page shows the machine tree; a search shows the matching cards in its place */
	var results = document.querySelector('.lam-search-results');
	var tree = document.querySelector('.lam-pt');
	if (results) results.hidden = false;
	if (results && tree) tree.hidden = true;
	var words = q.split(/\s+/);
	var items = document.querySelectorAll('.product-item-list .product-item');
	var shown = 0;
	items.forEach(function (item) {
		var text = item.textContent.toLowerCase();
		var match = words.every(function (w) { return text.indexOf(w) !== -1; });
		item.style.display = match ? '' : 'none';
		if (match) shown++;
	});
	document.querySelectorAll('.lam-menu-search input[name="q"]').forEach(function (i) { i.value = q; });
	var heading = document.querySelector('.product-item-list-box .product-category-filter-title h2');
	if (heading) heading.textContent = 'Search results for "' + q + '" \u2013 ' + shown + ' machine' + (shown === 1 ? '' : 's');
	if (!shown) {
		var list = document.querySelector('.product-item-list');
		if (list) list.insertAdjacentHTML('afterend', '<p class="lam-no-results">No machine found. <a href="/products/" title="All Lamination Machines">View all machines</a> or <a href="/contact/" title="Contact Mohindra Mechanical Works">contact us</a>.</p>');
	}
})();
