/* Comptage de visiteurs Bless Dev : sans cookie ni identifiant.
   Une personne compte une seule fois par jour (heure de Kinshasa) : le navigateur retient la date.
   Ajoutez ?moi=1 à l'adresse d'un site pour ne plus compter cet appareil (?moi=0 pour annuler). */
(function () {
  try {
    var url = new URL(document.currentScript.src).origin + "/api/hit";
    if (/[?&]moi=1\b/.test(location.search)) localStorage.setItem("bdm-moi", "1");
    if (/[?&]moi=0\b/.test(location.search)) localStorage.removeItem("bdm-moi");
    if (localStorage.getItem("bdm-moi")) return;
    var today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Kinshasa" });
    if (localStorage.getItem("bdm-jour") === today) return; // déjà venu aujourd'hui : plus rien à compter
    localStorage.setItem("bdm-jour", today);
    navigator.sendBeacon(url, JSON.stringify({ visitor: true }));
  } catch (e) {}
})();
