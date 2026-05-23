(function () {
  var pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'seasons.html', label: 'Seasons' },
    { href: 'crew.html', label: 'Crew' },
    { href: 'leadership.html', label: 'Leadership' },
    { href: 'faq.html', label: 'FAQ' },
    { href: 'vocabulary.html', label: 'Vocabulary' }
  ];

  var path = window.location.pathname;
  var currentPage = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  // Build nav links
  var linksHTML = pages.map(function (p) {
    var active = currentPage === p.href ? ' active' : '';
    return '<a href="' + p.href + '" class="nav-link' + active + '">' + p.label + '</a>';
  }).join('');

  // Inject nav
  var navEl = document.getElementById('site-nav');
  if (navEl) {
    navEl.innerHTML =
      '<nav class="nav" aria-label="Main navigation">' +
        '<div class="nav-inner">' +
          '<a href="index.html" class="nav-logo">' +
            '<img src="images/melroselogo.jpeg" alt="Melrose Drama" width="32" height="32">' +
            '<span>' +
              'Melrose Drama' +
              '<span class="nav-subtitle">Melrose High School</span>' +
            '</span>' +
          '</a>' +
          '<button class="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
          '<div class="nav-links">' + linksHTML + '</div>' +
        '</div>' +
      '</nav>';

    // Hamburger toggle
    var btn = navEl.querySelector('.nav-hamburger');
    var links = navEl.querySelector('.nav-links');
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('nav-open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
  }

  // Inject footer
  var footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML =
      '<footer class="footer">' +
        '<div class="container">' +
          '<div class="footer-logo">Melrose Drama</div>' +
          '<p>Melrose High School Theatre Program</p>' +
          '<div class="footer-contact">' +
            '<a href="https://www.instagram.com/melrosedrama1/" target="_blank" rel="noopener">@melrosedrama1</a>' +
          '</div>' +
          '<div class="footer-links">' +
            '<a href="index.html">Home</a>' +
            '<a href="seasons.html">Seasons</a>' +
            '<a href="crew.html">Crew</a>' +
            '<a href="leadership.html">Leadership</a>' +
            '<a href="faq.html">FAQ</a>' +
            '<a href="vocabulary.html">Vocabulary</a>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }
})();
