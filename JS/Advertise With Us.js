
document.addEventListener('DOMContentLoaded', function () {

  // =====================================================
  // 1. ELEMENTS
  // =====================================================

  const menuButton = document.getElementById('mobileMenuButton');
  const mobileNav = document.getElementById('mobileNav');
  const copyrightYear = document.getElementById('copyrightYear');

  if (!mobileNav) return;


  // =====================================================
  // 2. CLOSE ALL NESTED DROPDOWNS
  // =====================================================

  function closeAllNestedDropdowns() {

    mobileNav.querySelectorAll('.mobile-submenu').forEach(function (submenu) {
      submenu.classList.remove('open');
    });

    mobileNav.querySelectorAll('.mobile-simple-submenu').forEach(function (submenu) {
      submenu.classList.remove('open');
    });

    mobileNav.querySelectorAll('.mobile-submenu-toggle').forEach(function (toggle) {
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });

  }


  // =====================================================
  // 3. CLOSE ALL MAIN DROPDOWNS
  // =====================================================

  function closeAllMainDropdowns() {

    mobileNav.querySelectorAll('.mobile-toggle').forEach(function (toggle) {

      const submenuId = toggle.getAttribute('aria-controls');
      const submenu = submenuId
        ? document.getElementById(submenuId)
        : null;

      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');

      if (submenu) {
        submenu.classList.remove('open');
      }

    });

    closeAllNestedDropdowns();

  }


  // =====================================================
  // 4. CLOSE MOBILE MENU
  // =====================================================

  function closeMobileMenu() {

    mobileNav.classList.remove('open');

    if (menuButton) {

      menuButton.textContent = '☰';

      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');

    }

    closeAllMainDropdowns();

  }


  // =====================================================
  // 5. MOBILE MENU BUTTON
  // =====================================================

  if (menuButton) {

    menuButton.addEventListener('click', function () {

      const isOpen = mobileNav.classList.contains('open');

      if (isOpen) {

        closeMobileMenu();

      } else {

        mobileNav.classList.add('open');

        menuButton.textContent = '✕';

        menuButton.setAttribute('aria-expanded', 'true');
        menuButton.setAttribute('aria-label', 'Close navigation menu');

      }

    });

  }


  // =====================================================
  // 6. MAIN DROPDOWNS
  // ONLY ONE MAIN DROPDOWN CAN BE OPEN
  // =====================================================

  mobileNav.querySelectorAll('.mobile-toggle').forEach(function (toggle) {

    toggle.addEventListener('click', function (event) {

      event.preventDefault();

      const submenuId = toggle.getAttribute('aria-controls');

      const currentSubmenu = submenuId
        ? document.getElementById(submenuId)
        : null;

      if (!currentSubmenu || !mobileNav.contains(currentSubmenu)) return;

      const shouldOpen = !currentSubmenu.classList.contains('open');

      // Close every main and nested dropdown first
      closeAllMainDropdowns();

      // Open only the selected main dropdown
      if (shouldOpen) {

        currentSubmenu.classList.add('open');

        toggle.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');

      }

    });

  });


  // =====================================================
  // 7. NESTED DROPDOWNS
  // ONLY ONE NESTED DROPDOWN CAN BE OPEN
  // =====================================================

  mobileNav.querySelectorAll('.mobile-submenu-toggle').forEach(function (toggle) {

    toggle.addEventListener('click', function (event) {

      event.preventDefault();
      event.stopPropagation();

      const currentParent = toggle.closest('.mobile-submenu');

      if (!currentParent) return;

      const shouldOpen = !currentParent.classList.contains('open');

      // Close every nested dropdown first
      closeAllNestedDropdowns();

      // Open only the selected nested dropdown
      if (shouldOpen) {

        currentParent.classList.add('open');

        toggle.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');

        const submenu = currentParent.querySelector('.mobile-simple-submenu');

        if (submenu) {
          submenu.classList.add('open');
        }

      }

    });

  });


  // =====================================================
  // 8. CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED
  // =====================================================

  mobileNav.querySelectorAll('a').forEach(function (link) {

    link.addEventListener('click', function () {

      closeMobileMenu();

    });

  });


  // =====================================================
  // 9. CLOSE MENU WITH ESCAPE KEY
  // =====================================================

  document.addEventListener('keydown', function (event) {

    if (
      event.key === 'Escape' &&
      mobileNav.classList.contains('open')
    ) {

      closeMobileMenu();

    }

  });


  // =====================================================
  // 10. CLOSE MENU WHEN RESIZING TO DESKTOP
  // =====================================================

  window.addEventListener('resize', function () {

    if (window.innerWidth > 1000) {

      closeMobileMenu();

    }

  });


  // =====================================================
  // 11. AUTOMATIC COPYRIGHT YEAR
  // =====================================================

  if (copyrightYear) {

    copyrightYear.textContent = new Date().getFullYear();

  }

});

