// Shared menu and keyboard behaviour on all four pages.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const L = globalThis.TewahedoI18n;
  const navigation = $("#main-nav");
  $(".menu-button").addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    $(".menu-button").setAttribute("aria-expanded", String(open));
    $(".menu-button").setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    L.localize($(".menu-button"));
  });
  navigation.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      $(".menu-button").setAttribute("aria-expanded", "false");
      $(".menu-button").setAttribute("aria-label", "Open navigation");
      L.localize($(".menu-button"));
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      navigation.classList.remove("open");
      $(".menu-button").setAttribute("aria-expanded", "false");
      $(".menu-button").setAttribute("aria-label", "Open navigation");
      L.localize($(".menu-button"));
      $(".menu-button").focus();
    }
  });
})();
