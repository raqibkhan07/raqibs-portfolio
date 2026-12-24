
// ========================================
// 1. SELECT ELEMENTS
// ========================================

const menuRegion = document.getElementById("menuRegion");

const menuBtn = document.getElementById("menuBtn");

const menuOverlay = document.getElementById("menuOverlay");

const themeBtn = document.getElementById("themeBtn");

const themeIcon = document.getElementById("themeIcon");

const themeText = document.getElementById("themeText");

const menuLinks = document.querySelectorAll(".menu-links a");


// ========================================
// 2. MENU VARIABLES
// ========================================

let isMenuOpen = false;

let closeTimer;


// ========================================
// 3. OPEN MENU
// ========================================

function openMenu() {

    clearTimeout(closeTimer);

    isMenuOpen = true;

    menuOverlay.classList.add("active");

    menuBtn.classList.add("active");

    menuOverlay.inert = false;

    menuOverlay.setAttribute("aria-hidden", "false");

    menuBtn.setAttribute("aria-expanded", "true");

    menuBtn.setAttribute("aria-label", "Close Menu");

}


// ========================================
// 4. CLOSE MENU
// ========================================

function closeMenu(returnFocus = false) {

    clearTimeout(closeTimer);

    if (
        returnFocus ||
        menuOverlay.contains(document.activeElement)
    ) {

        menuBtn.focus();

    }

    isMenuOpen = false;

    menuOverlay.classList.remove("active");

    menuBtn.classList.remove("active");

    menuOverlay.inert = true;

    menuOverlay.setAttribute("aria-hidden", "true");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.setAttribute("aria-label", "Open Menu");

}


// ========================================
// 5. DESKTOP HOVER FUNCTIONALITY
// ========================================

menuRegion.addEventListener("pointerenter", function (event) {

    if (event.pointerType === "mouse") {

        openMenu();

    }

});


// Mouse Leave

menuRegion.addEventListener("pointerleave", function (event) {

    if (event.pointerType === "mouse") {

        closeTimer = setTimeout(function () {

            closeMenu();

        }, 180);

    }

});


// ========================================
// 6. MOBILE TAP & CLICK FUNCTIONALITY
// ========================================

menuBtn.addEventListener("click", function () {

    if (isMenuOpen) {

        closeMenu(true);

    } else {

        openMenu();

    }

});


// ========================================
// 7. OUTSIDE CLICK TO CLOSE MENU
// ========================================

document.addEventListener("click", function (event) {

    if (
        isMenuOpen &&
        !menuRegion.contains(event.target)
    ) {

        closeMenu();

    }

});


// ========================================
// 8. ESCAPE KEY FUNCTIONALITY
// ========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && isMenuOpen) {

        closeMenu(true);

    }

});


// Close when keyboard focus leaves menu

menuRegion.addEventListener("focusout", function (event) {

    if (
        isMenuOpen &&
        event.relatedTarget &&
        !menuRegion.contains(event.relatedTarget)
    ) {

        closeMenu();

    }

});


// ========================================
// 9. MENU LINK CLICK
// ========================================

menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeMenu();

    });

});


// ========================================
// 10. LIGHT AND DARK MODE
// ========================================

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.documentElement.classList.toggle("dark", isDark);

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeText.textContent = isDark ? "Light Mode" : "Dark Mode";

    try {

        localStorage.setItem("portfolioTheme", theme);

    } catch (error) {

        console.warn("Theme storage unavailable.");

    }

}


// ========================================
// 11. LOAD SAVED THEME
// ========================================

let savedTheme = "light";

try {

    savedTheme =
        localStorage.getItem("portfolioTheme") || "light";

} catch (error) {

    console.warn("Could not load saved theme.");

}

applyTheme(savedTheme);


// ========================================
// 12. THEME BUTTON CLICK
// ========================================

themeBtn.addEventListener("click", function () {

    const isDark = document.documentElement
        .classList.contains("dark");

    applyTheme(isDark ? "light" : "dark");

});


// ========================================
// 13. ACTIVE PAGE HIGHLIGHT
// ========================================

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

menuLinks.forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (currentPage === linkPage) {

        link.classList.add("active");

        link.setAttribute("aria-current", "page");

    } else {

        link.classList.remove("active");

        link.removeAttribute("aria-current");

    }

    // ========================================
// TYPING TEXT ANIMATION
// ========================================

const typingText = document.getElementById("typingText");

if (
    typingText &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const roles = [

        "Java Full Stack Developer",
        "Backend Developer",
        "Flutter Developer",
        "Software Developer"

    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeAnimation() {

        const currentRole = roles[roleIndex];

        if (isDeleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typingText.textContent =
            currentRole.substring(0, charIndex);

        let speed = isDeleting ? 45 : 90;

        if (!isDeleting && charIndex === currentRole.length) {

            isDeleting = true;

            speed = 1800;

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

            speed = 400;

        }

        setTimeout(typeAnimation, speed);

    }

    typingText.textContent = "";

    typeAnimation();

}


// ========================================
// MY JOURNEY SCROLL ANIMATION
// ========================================

const journeyItems =
    document.querySelectorAll(".journey-item");

const reduceMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (
    journeyItems.length > 0 &&
    "IntersectionObserver" in window &&
    !reduceMotion
) {

    const journeyObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    journeyItems.forEach(function (item) {

        item.classList.add("reveal-ready");

        journeyObserver.observe(item);

    });

}


// ========================================
// SKILLS PAGE FUNCTIONALITY
// ========================================

(function () {

    const filters =
        document.querySelectorAll(".filter-btn");

    const skillGroups =
        document.querySelectorAll(".skill-group");

    const technologyCards =
        document.querySelectorAll(".technology-card");


    // Only run on Skills Page

    if (!filters.length) return;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // Skill Card Animation

    function animateCard(card, index) {

        if (reducedMotion) return;

        card.classList.remove("skill-reveal");
        card.classList.remove("skill-visible");

        card.style.setProperty(
            "--skill-delay",
            `${index * 55}ms`
        );

        void card.offsetWidth;

        card.classList.add("skill-visible");

    }


    // Remove animation class after completion
    // This keeps hover animations working.

    technologyCards.forEach(function (card) {

        card.addEventListener("animationend", function (event) {

            if (event.animationName === "skillEntrance") {

                card.classList.remove("skill-visible");

            }

        });

    });


    // Scroll Animation

    let skillObserver = null;

    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        skillObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry, index) {

                    if (entry.isIntersecting) {

                        animateCard(entry.target, index);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        technologyCards.forEach(function (card) {

            card.classList.add("skill-reveal");

            skillObserver.observe(card);

        });

    }


    // Skill Filters

    filters.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory =
                button.getAttribute("data-filter");


            // Active Filter Button

            filters.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // Show Selected Skills

            skillGroups.forEach(function (group) {

                const category =
                    group.getAttribute("data-category");

                const isVisible =
                    selectedCategory === "all" ||
                    selectedCategory === category;

                group.hidden = !isVisible;


                if (isVisible) {

                    const cards = group.querySelectorAll(
                        ".technology-card"
                    );

                    cards.forEach(function (card, index) {

                        if (skillObserver) {

                            skillObserver.unobserve(card);

                        }

                        animateCard(card, index);

                    });

                }

            });

        });

    });

})();



// ========================================
// PROJECT PAGE FUNCTIONALITY
// ========================================

(function () {

    const projectFilters =
        document.querySelectorAll(".project-filter-btn");

    const projectCards =
        document.querySelectorAll(
            ".portfolio-projects .project-card"
        );

    const projectModal =
        document.getElementById("projectModal");


    // Run only on Projects Page

    if (!projectModal || !projectCards.length) return;


    // ========================================
    // PROJECT FILTERS
    // ========================================

    projectFilters.forEach(function (button) {

        button.addEventListener("click", function () {

            const selected =
                button.getAttribute("data-project-filter");


            projectFilters.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            projectCards.forEach(function (card) {

                const categories =
                    card.dataset.category.split(" ");

                const visible =
                    selected === "all" ||
                    categories.includes(selected);

                card.hidden = !visible;


                if (visible) {

                    card.classList.remove("project-enter");

                    void card.offsetWidth;

                    card.classList.add("project-enter");

                }

            });

        });

    });


    // ========================================
    // IMAGE PLACEHOLDERS & ANIMATION RESET
    // ========================================

    projectCards.forEach(function (card) {

        const image =
            card.querySelector(".project-cover img");

        image.addEventListener("error", function () {

            image.hidden = true;

        });

        if (image.complete && !image.naturalWidth) {

            image.hidden = true;

        }

        card.addEventListener("animationend", function () {

            card.classList.remove("project-enter");

        });

    });


    // ========================================
    // MODAL ELEMENTS
    // ========================================

    const modalTitle =
        document.getElementById("modalTitle");

    const modalDescription =
        document.getElementById("modalDescription");

    const modalTech =
        document.getElementById("modalTech");

    const modalFeatures =
        document.getElementById("modalFeatures");

    const modalImage =
        document.getElementById("modalImage");

    const modalPlaceholder =
        document.getElementById("modalImagePlaceholder");

    const galleryControls =
        document.getElementById("galleryControls");

    const galleryCounter =
        document.getElementById("galleryCounter");

    const prevButton =
        document.getElementById("prevProjectImage");

    const nextButton =
        document.getElementById("nextProjectImage");


    let galleryImages = [];

    let currentImageIndex = 0;

    let lastProjectButton = null;


    // ========================================
    // SCREENSHOT GALLERY
    // ========================================

    function showGalleryImage() {

        modalImage.hidden = true;

        modalPlaceholder.hidden = false;

        galleryControls.hidden = galleryImages.length <= 1;


        if (!galleryImages.length) return;


        modalImage.onload = function () {

            modalImage.hidden = false;

            modalPlaceholder.hidden = true;

        };


        modalImage.onerror = function () {

            modalImage.hidden = true;

            modalPlaceholder.hidden = false;

        };


        modalImage.src =
            galleryImages[currentImageIndex];

        modalImage.alt =
            `${modalTitle.textContent} screenshot ${currentImageIndex + 1}`;


        galleryCounter.textContent =

            `${currentImageIndex + 1} / ${galleryImages.length}`;

    }


    // Previous Screenshot

    prevButton.addEventListener("click", function () {

        if (galleryImages.length <= 1) return;

        currentImageIndex =

            (currentImageIndex - 1 + galleryImages.length)

            % galleryImages.length;

        showGalleryImage();

    });


    // Next Screenshot

    nextButton.addEventListener("click", function () {

        if (galleryImages.length <= 1) return;

        currentImageIndex =

            (currentImageIndex + 1)

            % galleryImages.length;

        showGalleryImage();

    });


    // ========================================
    // OPEN PROJECT DETAILS
    // ========================================

    projectCards.forEach(function (card) {

        const detailsButton =
            card.querySelector(".project-details-btn");

        detailsButton.addEventListener("click", function () {

            lastProjectButton = detailsButton;


            modalTitle.textContent =
                card.querySelector("h2").textContent;


            modalDescription.textContent =
                card.querySelector(".project-content p")
                    .textContent.trim();


            modalTech.innerHTML =
                card.querySelector(".project-tech").innerHTML;


            modalFeatures.innerHTML =
                card.querySelector(".project-features").innerHTML;


            galleryImages =

                (card.dataset.gallery || "")

                    .split(",")

                    .map(function (path) {

                        return path.trim();

                    })

                    .filter(Boolean);


            currentImageIndex = 0;

            showGalleryImage();

            projectModal.showModal();

            document.body.style.overflow = "hidden";

        });

    });


    // ========================================
    // CLOSE MODAL
    // ========================================

    projectModal.addEventListener("close", function () {

        document.body.style.overflow = "";

        if (lastProjectButton) {

            lastProjectButton.focus();

        }

    });


    // Close on Outside Click

    projectModal.addEventListener("click", function (event) {

        if (event.target !== projectModal) return;

        const rect =
            projectModal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;


        if (outside) {

            projectModal.close();

        }

    });

})();


// ========================================
// CERTIFICATE GALLERY FUNCTIONALITY
// ========================================

(function () {

    const certificateCards =
        document.querySelectorAll(
            ".premium-certificates .certificate-card"
        );

    const certificateModal =
        document.getElementById("certificateModal");


    // Run only on Certificates Page

    if (!certificateCards.length || !certificateModal) {

        return;

    }


    const modalTitle =
        document.getElementById("certificateModalTitle");

    const modalImage =
        document.getElementById("certificateModalImage");

    const downloadButton =
        document.getElementById("certificateDownload");


    let lastCertificateButton = null;


    // ========================================
    // CERTIFICATE CARDS
    // ========================================

    certificateCards.forEach(function (card) {

        const image =
            card.querySelector(".certificate-image img");

        const placeholder =
            card.querySelector(".certificate-placeholder");

        const viewButton =
            card.querySelector(".certificate-view-btn");

        const title =
            card.querySelector("h2").textContent;


        // Image Loaded Successfully

        function imageLoaded() {

            image.hidden = false;

            placeholder.hidden = true;

            viewButton.disabled = false;

            viewButton.textContent = "View Certificate";

        }


        // Image Not Available

        function imageMissing() {

            image.hidden = true;

            placeholder.hidden = false;

            viewButton.disabled = true;

            viewButton.textContent = "Certificate Coming Soon";

        }


        image.addEventListener("load", imageLoaded);

        image.addEventListener("error", imageMissing);


        if (image.complete) {

            if (image.naturalWidth > 0) {

                imageLoaded();

            } else {

                imageMissing();

            }

        }


        // ========================================
        // OPEN CERTIFICATE POPUP
        // ========================================

        viewButton.addEventListener("click", function () {

            lastCertificateButton = viewButton;

            modalTitle.textContent = title;

            modalImage.src = image.src;

            modalImage.alt = title + " Certificate";

            downloadButton.href = image.src;

            downloadButton.download =
                image.src.split("/").pop();


            certificateModal.showModal();

            document.body.style.overflow = "hidden";

        });

    });


    // ========================================
    // CLOSE CERTIFICATE POPUP
    // ========================================

    certificateModal.addEventListener("close", function () {

        document.body.style.overflow = "";

        if (lastCertificateButton) {

            lastCertificateButton.focus();

        }

    });


    // Outside Click

    certificateModal.addEventListener("click", function (event) {

        if (event.target !== certificateModal) return;


        const rect =
            certificateModal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;


        if (outside) {

            certificateModal.close();

        }

    });


    // ========================================
    // SCROLL ANIMATION
    // ========================================

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (
        "IntersectionObserver" in window &&
        !reduceMotion
    ) {

        const certificateObserver =
            new IntersectionObserver(

                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

                            observer.unobserve(entry.target);

                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );


        certificateCards.forEach(function (card) {

            card.classList.add("certificate-reveal");

            certificateObserver.observe(card);

        });

    }

})();


// ========================================
// CONTACT PAGE FUNCTIONALITY
// ========================================

(function () {

    const contactForm =
        document.getElementById("contactForm");

    if (!contactForm) return;


    // ========================================
    // YOUR PERSONAL CONTACT DETAILS
    // ========================================

  // ========================================
// PERSONAL CONTACT DETAILS
// ========================================

const contactDetails = {

    email: "raqib8604khanstp@gmail.com",

    phone: "+916307375517",

    github: "https://github.com/raqibkhan07",

    linkedin: "https://www.linkedin.com/in/07raqibkhan",

    instagram: "https://www.instagram.com/01_raqibkhan/",

    whatsapp: "https://wa.me/916307375517"

};


    // ========================================
    // DISPLAY EMAIL & PHONE
    // ========================================

    const emailLink =
        document.getElementById("contactEmail");

    const phoneLink =
        document.getElementById("contactPhone");

    const submitText =
        document.getElementById("contactSubmitText");


    if (contactDetails.email) {

        emailLink.textContent = contactDetails.email;

        emailLink.href =
            "mailto:" + contactDetails.email;

        emailLink.hidden = false;

        document.getElementById(
            "emailPlaceholder"
        ).hidden = true;

        submitText.textContent = "Open Email Draft";

    }


    if (contactDetails.phone) {

        phoneLink.textContent = contactDetails.phone;

        phoneLink.href =
            "tel:" + contactDetails.phone;

        phoneLink.hidden = false;

        document.getElementById(
            "phonePlaceholder"
        ).hidden = true;

    }


    // ========================================
    // SOCIAL MEDIA LINKS
    // ========================================

    const socialAccounts = [

        ["githubLink", contactDetails.github],

        ["linkedinLink", contactDetails.linkedin],

        ["instagramLink", contactDetails.instagram],

        ["whatsappLink", contactDetails.whatsapp]

    ];


    socialAccounts.forEach(function (account) {

        const id = account[0];

        const url = account[1];

        if (url && url.startsWith("https://")) {

            const link = document.getElementById(id);

            link.href = url;

            link.hidden = false;

            document.getElementById(
                "socialSection"
            ).hidden = false;

        }

    });


    // ========================================
    // MESSAGE CHARACTER COUNTER
    // ========================================

    const message =
        document.getElementById("message");

    const messageCounter =
        document.getElementById("messageCounter");

    message.addEventListener("input", function () {

        messageCounter.textContent =

            `${message.value.length} / 2000`;

    });


    // ========================================
    // CONTACT FORM SUBMISSION
    // ========================================

    const formStatus =
        document.getElementById("formStatus");


    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const userMessage =
            message.value.trim();


        // Validation

        if (!name || !email || !subject || !userMessage) {

            formStatus.className = "form-status error";

            formStatus.textContent =
                "Please fill in all the required fields.";

            return;

        }


        const emailBody =

            `Name: ${name}\n` +

            `Email: ${email}\n\n` +

            `Message:\n${userMessage}`;


        // Open Email Application

        if (contactDetails.email) {

            const mailtoURL =

                `mailto:${contactDetails.email}` +

                `?subject=${encodeURIComponent(subject)}` +

                `&body=${encodeURIComponent(emailBody)}`;


            window.location.href = mailtoURL;

            formStatus.className = "form-status";

            formStatus.textContent =
                "Send the draft from your email application.";

        } else {

            // Copy Message Until Email Is Configured

            try {

                await navigator.clipboard.writeText(

                    `Subject: ${subject}\n\n${emailBody}`

                );

                formStatus.className = "form-status success";

                formStatus.textContent =
                    "Message copied. No email has been sent.";

            } catch (error) {

                formStatus.className = "form-status error";

                formStatus.textContent =
                    "Could not copy the message. Please copy it manually.";

            }

        }

    });

})();


// ========================================
// RESUME DROPDOWN FUNCTIONALITY
// ========================================

(function () {

    const resumeBtn =
        document.getElementById("resumeBtn");

    const resumeDropdown =
        document.getElementById("resumeDropdown");

    const resumeContainer =
        document.getElementById("resumeContainer");


    // Run only on Home Page

    if (!resumeBtn || !resumeDropdown || !resumeContainer) {

        return;

    }


    let resumeOpen = false;


    // Open Resume Dropdown

    function openResume() {

        resumeOpen = true;

        resumeDropdown.classList.add("active");

        resumeBtn.classList.add("active");

        resumeDropdown.inert = false;

        resumeDropdown.setAttribute("aria-hidden", "false");

        resumeBtn.setAttribute("aria-expanded", "true");

    }


    // Close Resume Dropdown

    function closeResume(returnFocus = false) {

        resumeOpen = false;

        if (
            returnFocus ||
            resumeDropdown.contains(document.activeElement)
        ) {

            resumeBtn.focus();

        }

        resumeDropdown.classList.remove("active");

        resumeBtn.classList.remove("active");

        resumeDropdown.inert = true;

        resumeDropdown.setAttribute("aria-hidden", "true");

        resumeBtn.setAttribute("aria-expanded", "false");

    }


    // Download Resume Button Click

    resumeBtn.addEventListener("click", function () {

        if (resumeOpen) {

            closeResume();

        } else {

            openResume();

        }

    });


    // Outside Click

    document.addEventListener("click", function (event) {

        if (
            resumeOpen &&
            !resumeContainer.contains(event.target)
        ) {

            closeResume();

        }

    });


    // Escape Key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && resumeOpen) {

            closeResume(true);

        }

    });


    // Close when keyboard focus leaves the dropdown

    resumeContainer.addEventListener("focusout", function (event) {

        if (
            resumeOpen &&
            event.relatedTarget &&
            !resumeContainer.contains(event.relatedTarget)
        ) {

            closeResume();

        }

    });


    // Close Dropdown After Selecting Resume

    const resumeLinks =
        resumeDropdown.querySelectorAll(".resume-option");

    resumeLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            closeResume(true);

        });

    });

})();




});


// ========================================
// 14. SUCCESS MESSAGE
// ========================================

console.log("Premium Glass Menu loaded successfully!");
