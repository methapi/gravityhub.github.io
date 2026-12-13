(function() {
	const isMobile = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i
	.test(navigator.userAgent);
	if (!isMobile) {
		window.location.replace("/mobileOnly.html");
	}
})();