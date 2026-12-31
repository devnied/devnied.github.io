/*
 * Plain ES5, no library: every API used here (querySelectorAll, classList,
 * addEventListener, the hidden property) predates the flexbox and grid the
 * stylesheet already relies on, so this runs anywhere the site renders.
 */
(function () {
	"use strict";

	function all(selector, root) {
		return Array.prototype.slice.call((root || document).querySelectorAll(selector));
	}

	// --- menu ---------------------------------------------------------------
	// Last match wins, so /about/ marks About rather than Apps, whose href "/"
	// prefixes every path on the site.
	var selected = null;
	var menu = all(".menu a");
	for (var i = menu.length - 1; i >= 0; i--) {
		if (location.pathname.indexOf(menu[i].getAttribute("href")) === 0) {
			menu[i].className += " active";
			selected = menu[i];
			break;
		}
	}

	// The address is assembled here rather than published in the markup.
	var mail = document.querySelector(".mail");
	if (mail) {
		mail.setAttribute("href", "mai" + "lto" + ":mx" + "julien" + "@" + "gmail" + "." + "com");
	}

	// The back arrow returns to the section the page belongs to.
	var back = document.querySelector(".back");
	if (back && selected) {
		back.addEventListener("click", function () {
			location.href = selected.getAttribute("href");
		});
	}

	// --- language menu ------------------------------------------------------
	// <details> has no light dismiss of its own: without this the list stays
	// open until the summary is clicked again.
	function closeLangMenus(event) {
		var open = all("details.cc-langs-toggle[open]");
		for (var i = 0; i < open.length; i++) {
			if (!event || !open[i].contains(event.target)) open[i].removeAttribute("open");
		}
	}

	document.addEventListener("click", closeLangMenus);
	document.addEventListener("keyup", function (event) {
		// "Esc" is what Internet Explorer and old Edge report.
		if (event.key === "Escape" || event.key === "Esc" || event.keyCode === 27) {
			closeLangMenus(null);
		}
	});

	// --- platform filter (home page) ----------------------------------------
	var filter = document.querySelector(".app-filter");
	if (filter) {
		var cards = all(".app-card");
		var buttons = all(".app-filter-btn", filter);
		var storeLinks = all(".app-card .store-badges li, .app-card .app-pro");

		var runsOn = function (item, platform) {
			return platform === "all" ||
				(item.getAttribute("data-platform") || "").split(" ").indexOf(platform) !== -1;
		};

		var countFor = function (platform) {
			var n = 0;
			for (var i = 0; i < cards.length; i++) if (runsOn(cards[i], platform)) n++;
			return n;
		};

		for (var b = 0; b < buttons.length; b++) {
			// The counts ship in the markup so a crawler reads them; this only
			// keeps them honest if a card is added and the number is not.
			var badge = buttons[b].querySelector(".app-filter-count");
			if (badge) badge.textContent = countFor(buttons[b].getAttribute("data-platform"));

			buttons[b].addEventListener("click", function () {
				var platform = this.getAttribute("data-platform");
				for (var i = 0; i < buttons.length; i++) {
					var on = buttons[i] === this;
					buttons[i].className = on ? "app-filter-btn is-on" : "app-filter-btn";
					buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
				}
				for (var c = 0; c < cards.length; c++) {
					cards[c].hidden = !runsOn(cards[c], platform);
				}
				// A card can run on both platforms, so its own store buttons are
				// filtered too: no Google Play, Galaxy Store or AppGallery badge
				// left under an iOS-only list.
				for (var l = 0; l < storeLinks.length; l++) {
					storeLinks[l].hidden = !runsOn(storeLinks[l], platform);
				}
			});
		}

		// Revealed only once the handlers are attached, so the bar is never a
		// control that cannot filter anything.
		filter.removeAttribute("hidden");
	}

	// --- YouTube videos -----------------------------------------------------
	// The player, and its cookies, only load once the visitor asks for them.
	all("[data-youtube]").forEach(function (link) {
		link.addEventListener("click", function (event) {
			if (event.metaKey || event.ctrlKey || event.shiftKey) return;
			event.preventDefault();
			var player = document.createElement("iframe");
			player.src = "https://www.youtube-nocookie.com/embed/" + link.getAttribute("data-youtube") + "?autoplay=1&rel=0";
			player.title = link.getAttribute("aria-label");
			player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
			player.referrerPolicy = "strict-origin-when-cross-origin";
			link.parentNode.replaceChild(player, link);
			player.focus();
		});
	});

	// --- screenshots: carousel and zoom -------------------------------------
	function arrowButton(className, label, text) {
		var button = document.createElement("button");
		button.type = "button";
		button.className = "screen-arrow " + className;
		button.setAttribute("aria-label", label);
		button.textContent = text;
		return button;
	}

	function buildZoom(images) {
		var dialog = document.createElement("dialog");
		if (!dialog.showModal) return null;
		var picture = document.createElement("img");
		var caption = document.createElement("p");
		var close = arrowButton("screen-close", "Close", "\u00d7");
		var prev = arrowButton("screen-prev", "Previous screenshot", "\u2039");
		var next = arrowButton("screen-next", "Next screenshot", "\u203a");
		var current = 0;
		var touchX = null;

		function show(index) {
			current = (index + images.length) % images.length;
			picture.src = images[current].currentSrc || images[current].src;
			picture.alt = images[current].alt;
			caption.textContent = images[current].alt + " (" + (current + 1) + "/" + images.length + ")";
		}

		dialog.className = "screen-dialog";
		dialog.setAttribute("aria-label", "Screenshots");
		caption.setAttribute("aria-live", "polite");
		[close, prev, picture, next, caption].forEach(function (node) { dialog.appendChild(node); });
		document.body.appendChild(dialog);

		prev.addEventListener("click", function () { show(current - 1); });
		next.addEventListener("click", function () { show(current + 1); });
		close.addEventListener("click", function () { dialog.close(); });
		dialog.addEventListener("click", function (event) {
			if (event.target === dialog) dialog.close();
		});
		dialog.addEventListener("keydown", function (event) {
			if (event.key === "ArrowLeft") show(current - 1);
			if (event.key === "ArrowRight") show(current + 1);
		});
		dialog.addEventListener("touchstart", function (event) {
			touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
		}, { passive: true });
		dialog.addEventListener("touchend", function (event) {
			if (touchX === null) return;
			var moved = event.changedTouches[0].clientX - touchX;
			if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
			touchX = null;
		});

		return function (index) {
			show(index);
			dialog.showModal();
		};
	}

	all(".screen-container").forEach(function (strip) {
		var images = all("img", strip);
		var zoom = buildZoom(images);
		var carousel = document.createElement("div");
		var prev = arrowButton("screen-prev", "Scroll to previous screenshots", "\u2039");
		var next = arrowButton("screen-next", "Scroll to next screenshots", "\u203a");

		if (zoom) {
			all(".screen-container > *").forEach(function (item) {
				if (item.parentNode !== strip || item.querySelector("video")) return;
				var index = images.indexOf(item.querySelector("img") || item);
				var button = document.createElement("button");
				button.type = "button";
				button.className = "screen-zoom";
				button.setAttribute("aria-label", "Zoom: " + images[index].alt);
				strip.replaceChild(button, item);
				button.appendChild(item);
				button.addEventListener("click", function () { zoom(index); });
			});
		}

		function update() {
			prev.hidden = strip.scrollLeft < 5;
			next.hidden = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 5;
		}

		carousel.className = "screen-carousel";
		strip.parentNode.insertBefore(carousel, strip);
		carousel.appendChild(prev);
		carousel.appendChild(strip);
		carousel.appendChild(next);
		prev.addEventListener("click", function () { strip.scrollLeft -= strip.clientWidth * 0.8; });
		next.addEventListener("click", function () { strip.scrollLeft += strip.clientWidth * 0.8; });
		strip.addEventListener("scroll", update);
		window.addEventListener("resize", update);
		// The strip only has its real width once the lazy images are in.
		images.forEach(function (image) { image.addEventListener("load", update); });
		update();
	});

	var devices = all("[data-device]");
	if (devices.length > 1) {
		var picker = document.createElement("div");
		var choices = devices.map(function (strip, index) {
			var button = document.createElement("button");
			button.type = "button";
			button.textContent = strip.getAttribute("data-device");
			button.addEventListener("click", function () { showDevice(index); });
			picker.appendChild(button);
			return button;
		});
		var showDevice = function (selected) {
			devices.forEach(function (strip, index) {
				strip.parentNode.hidden = index !== selected;
				if (index !== selected) all("video", strip).forEach(function (video) { video.pause(); });
				choices[index].setAttribute("aria-pressed", String(index === selected));
			});
			window.dispatchEvent(new Event("resize"));
		};
		picker.className = "device-picker";
		picker.setAttribute("role", "group");
		picker.setAttribute("aria-label", "Device shown in the screenshots");
		devices[0].parentNode.parentNode.insertBefore(picker, devices[0].parentNode);
		showDevice(0);
	}

	// --- tag page -----------------------------------------------------------
	if (location.pathname.indexOf("/tag/") === 0) {
		var heading = document.querySelector("h1");
		var posts = all(".posts li");

		// Written into a span of its own: rewriting the whole heading would take
		// the back arrow, which is one of its children, down with it.
		var label = null;
		var setHeading = function (text) {
			if (!heading) return;
			if (!label) {
				label = document.createElement("span");
				for (var i = heading.childNodes.length - 1; i >= 0; i--) {
					if (heading.childNodes[i].nodeType === 3) heading.removeChild(heading.childNodes[i]);
				}
				heading.appendChild(label);
			}
			label.textContent = text;
		};

		var applyTag = function () {
			var tag = location.hash;
			setHeading("TAG " + tag);
			for (var i = 0; i < posts.length; i++) {
				var rel = (posts[i].getAttribute("rel") || "").toLowerCase();
				posts[i].hidden = rel.indexOf(tag.toLowerCase() + ",") === -1;
			}
		};

		applyTag();
		// Covers the tag links, the browser's Back button and a pasted URL alike.
		window.addEventListener("hashchange", applyTag);
	}
})();
