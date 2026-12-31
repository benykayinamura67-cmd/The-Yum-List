
"use strict";

/* =========================================================
   CHEFELITE PREMIUM NAVIGATION SYSTEM
   Mobile Menu + Dropdowns + Navbar Scroll
   Single navigation controller
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       1. MOBILE NAVIGATION OPEN / CLOSE
    ===================================================== */

    const mobileMenuButton = document.getElementById("mobileMenuButton");
    const mobileNav = document.getElementById("mobileNav");

    if (mobileMenuButton && mobileNav) {

        const menuLines = mobileMenuButton.querySelectorAll(".menu-line");

        function closeAllDropdowns() {

            // Close main dropdowns
            mobileNav.querySelectorAll(
                ".mobile-travel-toggle, #mobileAboutToggle, #mobileEatDrinkToggle"
            ).forEach(function (button) {

                button.setAttribute("aria-expanded", "false");

                const targetId = button.getAttribute("aria-controls");
                const menu = targetId
                    ? document.getElementById(targetId)
                    : null;

                if (menu && mobileNav.contains(menu)) {
                    menu.classList.remove("active", "is-open");
                    menu.setAttribute("aria-hidden", "true");
                }

            });

            // Close regional submenus
            mobileNav.querySelectorAll(".mobile-submenu-toggle").forEach(function (button) {

                button.setAttribute("aria-expanded", "false");

                const submenu = button.nextElementSibling;

                if (submenu) {
                    submenu.classList.remove("active", "is-open");
                }

            });

        }


        function setMobileMenu(open) {

            // Main navigation visibility
            mobileNav.classList.toggle("mobile-nav-open", open);

            // Button accessibility
            mobileMenuButton.setAttribute("aria-expanded", String(open));

            mobileMenuButton.setAttribute(
                "aria-label",
                open ? "Close navigation menu" : "Open navigation menu"
            );

            // Hamburger to X animation
            if (menuLines.length >= 3) {

                menuLines[0].style.transform = open
                    ? "translateY(6px) rotate(45deg)"
                    : "";

                menuLines[1].style.opacity = open ? "0" : "1";

                menuLines[2].style.transform = open
                    ? "translateY(-6px) rotate(-45deg)"
                    : "";

            }

            // Body state
            document.body.classList.toggle("mobile-menu-open", open);

            // Reset all dropdowns when main menu closes
            if (!open) {
                closeAllDropdowns();
            }

        }


        // Hamburger button toggle
        mobileMenuButton.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen =
                mobileMenuButton.getAttribute("aria-expanded") === "true";

            setMobileMenu(!isOpen);

        });


        // Close when clicking an actual navigation link
        mobileNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                setMobileMenu(false);
            });

        });


        // Close when clicking outside
        document.addEventListener("click", function (event) {

            const isOpen =
                mobileMenuButton.getAttribute("aria-expanded") === "true";

            if (
                isOpen &&
                !mobileMenuButton.contains(event.target) &&
                !mobileNav.contains(event.target)
            ) {
                setMobileMenu(false);
            }

        });


        // Close with Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                setMobileMenu(false);
            }

        });


        // Initial state
        setMobileMenu(false);

/* =================================================
   2. MOBILE MAIN DROPDOWNS
   ABOUT US / STAY / EAT & DRINK / TRAVEL
================================================= */

const dropdownButtons = mobileNav.querySelectorAll(
    "#mobileAboutToggle, #mobileStayToggle, #mobileEatDrinkToggle, #mobileTravelToggle"
);

dropdownButtons.forEach(function (button) {

    const menuId = button.getAttribute("aria-controls");

    if (!menuId) return;

    const dropdown = document.getElementById(menuId);

    if (!dropdown || !mobileNav.contains(dropdown)) return;

    if (!button.hasAttribute("aria-expanded")) {
        button.setAttribute("aria-expanded", "false");
    }

    button.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const isOpen =
            button.getAttribute("aria-expanded") === "true";

        // Close all other main dropdowns
        dropdownButtons.forEach(function (otherButton) {

            if (otherButton === button) return;

            otherButton.setAttribute("aria-expanded", "false");

            const otherId = otherButton.getAttribute("aria-controls");

            const otherMenu = otherId
                ? document.getElementById(otherId)
                : null;

            if (otherMenu && mobileNav.contains(otherMenu)) {

                otherMenu.classList.remove("active", "is-open");

                otherMenu.hidden = true;

                otherMenu.setAttribute("aria-hidden", "true");

                // Close nested submenus
                otherMenu.querySelectorAll(
                    ".mobile-submenu-toggle"
                ).forEach(function (subButton) {

                    subButton.setAttribute("aria-expanded", "false");

                    const submenu = subButton.nextElementSibling;

                    if (submenu) {
                        submenu.classList.remove("active", "is-open");
                        submenu.hidden = true;
                        submenu.setAttribute("aria-hidden", "true");
                    }

                });

            }

        });

        // Toggle selected dropdown
        button.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        dropdown.classList.toggle("active", !isOpen);
        dropdown.classList.toggle("is-open", !isOpen);

        dropdown.hidden = isOpen;

        dropdown.setAttribute(
            "aria-hidden",
            String(isOpen)
        );

        // Close nested submenus when parent closes
        if (isOpen) {

            dropdown.querySelectorAll(
                ".mobile-submenu-toggle"
            ).forEach(function (subButton) {

                subButton.setAttribute("aria-expanded", "false");

                const submenu = subButton.nextElementSibling;

                if (submenu) {
                    submenu.classList.remove("active", "is-open");
                    submenu.hidden = true;
                    submenu.setAttribute("aria-hidden", "true");
                }

            });

        }

    });

});

        const regionalButtons = mobileNav.querySelectorAll(
            ".mobile-submenu-toggle"
        );


        regionalButtons.forEach(function (button) {

            const submenu = button.nextElementSibling;

            if (
                !submenu ||
                !submenu.classList.contains("mobile-submenu-content")
            ) {
                return;
            }


            button.setAttribute("aria-expanded", "false");


            button.addEventListener("click", function (event) {

                event.preventDefault();
                event.stopPropagation();

                const isOpen =
                    button.getAttribute("aria-expanded") === "true";


                // Close sibling regional submenus only
                const parentMenu = button.closest(".mobile-travel-menu");

                if (parentMenu) {

                    parentMenu.querySelectorAll(".mobile-submenu-toggle").forEach(function (otherButton) {

                        if (otherButton === button) return;

                        otherButton.setAttribute("aria-expanded", "false");

                        const otherSubmenu = otherButton.nextElementSibling;

                        if (otherSubmenu) {
                            otherSubmenu.classList.remove("active", "is-open");
                        }

                    });

                }


                // Toggle selected region
                button.setAttribute("aria-expanded", String(!isOpen));

                submenu.classList.toggle("active", !isOpen);
                submenu.classList.toggle("is-open", !isOpen);

            });

        });

    }



    /* =====================================================
       4. NAVBAR BACKGROUND ON SCROLL
    ===================================================== */

    const navbar = document.getElementById("navbar");

    if (navbar) {

        function updateNavbar() {

            navbar.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }

        window.addEventListener(
            "scroll",
            updateNavbar,
            { passive: true }
        );

        updateNavbar();

    }

});
