/* Makes copying harder: no right click, copying, selecting, saving or dragging of photos and text.
   Form fields, phone numbers and e-mail addresses still work, so customers can write and call. */
(function () {
	var FREE = 'input, textarea, select, [contenteditable="true"], a[href^="tel:"], a[href^="mailto:"]';
	function free(e) {
		var t = e.target;
		if (t && t.nodeType === 3) t = t.parentElement;
		return !!(t && t.closest && t.closest(FREE));
	}
	['contextmenu', 'copy', 'cut', 'selectstart', 'dragstart'].forEach(function (name) {
		document.addEventListener(name, function (e) { if (!free(e)) e.preventDefault(); }, true);
	});
	document.addEventListener('keydown', function (e) {
		var k = (e.key || '').toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
		// Save page, view source and the developer tools
		if (k === 'f12' || (ctrl && !e.shiftKey && !e.altKey && (k === 's' || k === 'u')) || (ctrl && (e.shiftKey || e.altKey) && (k === 'i' || k === 'j' || k === 'c'))) e.preventDefault();
		else if (ctrl && !e.altKey && k === 'a' && !free(e)) e.preventDefault();
	}, true);
})();
