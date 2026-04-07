(function () {
  try {
    if (localStorage.getItem("nova-theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  } catch (_) {
    /* ignore */
  }
})();
