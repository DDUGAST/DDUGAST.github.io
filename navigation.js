/* Le menu reste utilisable au clavier et sans JavaScript. */
(() => {
  const menu = document.getElementById('projets');
  function fermerAilleurs(e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  }
  document.addEventListener('click', fermerAilleurs);
  document.addEventListener('focusin', fermerAilleurs);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  window.addEventListener('pageshow', () => { menu.open = false; });

  // Liens diffusés avant la séparation des projets.
  if (document.querySelector('.vedette')) {
    function suivreAncienLien() {
      if (location.hash === '#logiciel') {
        location.replace('wattmetre-ina228.html#logiciel');
      }
    }
    suivreAncienLien();
    window.addEventListener('hashchange', suivreAncienLien);
  }

  // La visionneuse externe n'est chargée qu'à la demande.
  const vue = document.getElementById('modele');
  if (vue) {
    const bouton = document.querySelector('.activer-3d');
    const cadre = vue.querySelector('iframe');
    bouton.addEventListener('click', () => {
      if (!cadre.hasAttribute('src')) cadre.src = cadre.dataset.src;
      vue.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      vue.querySelector('h2').focus({preventScroll:true});
      vue.scrollIntoView({block:'start'});
    });
    vue.querySelector('.fermer').addEventListener('click', () => {
      vue.hidden = true;
      bouton.setAttribute('aria-expanded', 'false');
      bouton.focus();
    });
  }
})();
