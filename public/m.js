/* Comptage de visites Bless Dev : sans cookie ni identifiant.
   Le navigateur retient seulement la date de la dernière visite comptée.
   Ajoutez ?moi=1 à l'adresse d'un site pour ne plus compter cet appareil (?moi=0 pour annuler). */
(function () {
  try {
    var url = new URL(document.currentScript.src).origin + "/api/hit";
    if (/[?&]moi=1\b/.test(location.search)) localStorage.setItem("bdm-moi", "1");
    if (/[?&]moi=0\b/.test(location.search)) localStorage.removeItem("bdm-moi");
    if (localStorage.getItem("bdm-moi")) return;
    var last = "";
    var hit = function () {
      if (location.pathname === last) return;
      last = location.pathname;
      var today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Kinshasa" });
      var visit = !sessionStorage.getItem("bdm-visite");
      var visitor = localStorage.getItem("bdm-jour") !== today;
      sessionStorage.setItem("bdm-visite", "1");
      localStorage.setItem("bdm-jour", today);
      navigator.sendBeacon(url, JSON.stringify({ visit: visit, visitor: visitor }));
    };
    // Sites à une seule page : chaque changement d'adresse compte comme une page vue.
    var push = history.pushState;
    history.pushState = function () { push.apply(this, arguments); hit(); };
    addEventListener("popstate", hit);
    hit();
  } catch (e) {}
})();
