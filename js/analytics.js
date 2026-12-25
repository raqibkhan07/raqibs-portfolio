
/* ========================================
   GOOGLE ANALYTICS & PRIVACY CONSENT
   RAQIB'S PORTFOLIO
======================================== */

(() => {
    "use strict";

    const measurementId = "G-ZRJTTXTBVW";
    const consentKey = "raqib-portfolio.analytics-choice.v1";
    const cookiePrefix = "raqib_portfolio";
    const cookiePath = "/raqibs-portfolio/";

    let analyticsStarted = false;
    let choice = null;

    // Check previous visitor preference

    try {
        const saved = localStorage.getItem(consentKey);

        if (saved === "allow" || saved === "decline") {
            choice = saved;
        }

    } catch {
        // Storage may be unavailable
    }


    // Save visitor preference

    function rememberChoice(value) {

        choice = value;

        try {
            localStorage.setItem(consentKey, value);
        } catch {
            // Continue without persistent storage
        }

    }


    // Start Google Analytics after permission

    function startAnalytics() {

        if (analyticsStarted || choice !== "allow") {
            return;
        }

        analyticsStarted = true;

        window["ga-disable-" + measurementId] = false;

        window.dataLayer = window.dataLayer || [];

        window.gtag = window.gtag || function () {
            window.dataLayer.push(arguments);
        };

        const gtag = window.gtag;

        gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        gtag("js", new Date());

        gtag("set", "cookie_prefix", cookiePrefix);
        gtag("set", "cookie_path", cookiePath);
        gtag("set", "cookie_domain", "none");
        gtag("set", "cookie_expires", 60 * 60 * 24 * 90);

        let referrer = "";

        try {
            if (document.referrer) {
                referrer = new URL(document.referrer).origin + "/";
            }
        } catch {
            // Ignore invalid referrer
        }

        gtag("config", measurementId, {

            allow_google_signals: false,

            allow_ad_personalization_signals: false,

            page_location: location.origin + location.pathname,

            page_referrer: referrer

        });

        const tag = document.createElement("script");

        tag.async = true;

        tag.src =
            "https://www.googletagmanager.com/gtag/js?id=" +
            measurementId;

        tag.id = "raqib-ga4-tag";

        document.head.appendChild(tag);

    }


    // Remove this portfolio's analytics cookies

    function clearPortfolioAnalyticsCookies() {

        document.cookie.split(";").forEach(entry => {

            const name = entry.split("=")[0].trim();

            if (name.startsWith(cookiePrefix + "_")) {

                document.cookie =
                    name +
                    "=; Max-Age=0; path=" +
                    cookiePath +
                    "; SameSite=Lax; Secure";

            }

        });

    }


    /* ========================================
       PRIVACY CONSENT POPUP
    ======================================== */

    function setupConsentUI() {

        const style = document.createElement("style");

        style.textContent = `

            .portfolio-consent[hidden] {
                display: none !important;
            }

            .portfolio-consent {

                position: fixed;

                left: 16px;
                bottom: 16px;

                width: min(440px, calc(100vw - 32px));

                z-index: 9999;

                padding: 20px;

                border: 1px solid var(--border, #e2e8f0);

                border-radius: 16px;

                background: var(--background, #fff);

                color: var(--text, #111827);

                box-shadow:
                    0 14px 40px rgba(15, 23, 42, .20);

                font-family: inherit;

                line-height: 1.5;

            }

            .portfolio-consent h2 {

                margin: 0 0 8px;

                font-size: 18px;

                font-weight: 600;

            }

            .portfolio-consent p {

                font-size: 13px;

                margin: 0 0 16px;

                color: var(--secondary-text, #64748b);

            }

            .portfolio-consent a {
                text-decoration: underline;
            }

            .portfolio-consent-actions {

                display: flex;

                flex-wrap: wrap;

                gap: 8px;

            }

            .portfolio-consent-actions button {

                flex: 1 1 140px;

                padding: 10px 12px;

                border-radius: 9px;

                border: 1px solid var(--border, #e2e8f0);

                background: var(--surface, #f8fafc);

                color: var(--text, #111827);

                font-family: inherit;

                font-size: 13px;

                font-weight: 600;

                cursor: pointer;

            }

            .portfolio-consent-actions button:focus-visible,
            .portfolio-cookie-settings:focus-visible {

                outline: 2px solid var(--primary, #2563eb);

                outline-offset: 3px;

            }

            .portfolio-cookie-settings {

                margin-top: 8px;

                padding: 4px;

                background: transparent;

                border: 0;

                color: var(--secondary-text, #64748b);

                font: inherit;

                font-size: 12px;

                text-decoration: underline;

                cursor: pointer;

            }

        `;

        document.head.appendChild(style);


        // Create popup

        const banner = document.createElement("section");

        banner.className = "portfolio-consent";

        banner.setAttribute("role", "region");

        banner.setAttribute(
            "aria-labelledby",
            "portfolio-consent-title"
        );

        banner.hidden = choice !== null;

        banner.innerHTML = `

            <h2 id="portfolio-consent-title">
                Analytics preferences
            </h2>

            <p>

                With your permission, this portfolio uses
                Google Analytics cookies to understand
                page visits, scrolling and resume download
                clicks.

                Google receives this usage information.

                Advertising features are disabled.

                You can decline or change your choice
                at any time using Cookie settings.

                <a href="https://policies.google.com/privacy"
                   target="_blank"
                   rel="noopener noreferrer">

                    Google Privacy Policy

                </a>.

            </p>

            <div class="portfolio-consent-actions">

                <button type="button" data-choice="decline">
                    Decline
                </button>

                <button type="button" data-choice="allow">
                    Allow analytics
                </button>

            </div>

        `;


        // Cookie settings button

        const settings = document.createElement("button");

        settings.type = "button";

        settings.className = "portfolio-cookie-settings";

        settings.textContent = "Cookie settings";


        // Accept Analytics

        banner.querySelector('[data-choice="allow"]')
            .addEventListener("click", () => {

                rememberChoice("allow");

                banner.hidden = true;

                startAnalytics();

                settings.focus();

            });


        // Decline Analytics

        banner.querySelector('[data-choice="decline"]')
            .addEventListener("click", () => {

                rememberChoice("decline");

                window["ga-disable-" + measurementId] = true;

                clearPortfolioAnalyticsCookies();

                banner.hidden = true;

                if (analyticsStarted) {

                    location.reload();

                    return;

                }

                settings.focus();

            });


        // Reopen cookie preferences

        settings.addEventListener("click", () => {

            banner.hidden = false;

            banner.querySelector('[data-choice="decline"]').focus();

        });


        // Add settings in footer

        (document.querySelector("footer") || document.body)
            .appendChild(settings);

        document.body.appendChild(banner);


        // Start Analytics for previously accepted visitors

        if (choice === "allow") {

            startAnalytics();

        }

    }


    // Initialize after page load

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            setupConsentUI,
            { once: true }
        );

    } else {

        setupConsentUI();

    }

})();
