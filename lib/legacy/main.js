/* eslint-disable */
// @ts-nocheck
/**
 * Site behaviours ported from the supplied js/main.js (logic kept as-is for parity).
 * Runs once per page mount inside <SiteBehaviors/>. jQuery is replaced by a tiny shim,
 * libraries come from npm, and every document/window listener, timer and ScrollTrigger
 * created here is tracked so the returned cleanup can undo it on route change.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import Swiper from "swiper";
import { Fancybox } from "@fancyapps/ui";
import { mergeGuestCart } from "@/lib/guest-cart";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export function initSite() {
  const realDoc = globalThis.document;
  const realWin = globalThis.window;
  Object.assign(realWin, { gsap, ScrollTrigger, ScrollSmoother, SplitText, Swiper });

  const listeners = [];
  const timers = [];
  const frames = [];
  const wrapTarget = (target, immediate) =>
    new Proxy(target, {
      get(t, prop) {
        if (prop === "addEventListener")
          return (type, fn, opts) => {
            if (immediate.includes(type)) { fn.call(t, new Event(type)); return; }
            listeners.push([t, type, fn, opts]);
            t.addEventListener(type, fn, opts);
          };
        const v = Reflect.get(t, prop, t);
        // bind native methods only (keeps statics like ScrollSmoother.get on user globals)
        return typeof v === "function" && /\[native code\]/.test(Function.prototype.toString.call(v)) && !/^[A-Z]/.test(String(prop)) ? v.bind(t) : v;
      },
      set(t, prop, v) { t[prop] = v; return true; },
    });
  const document = wrapTarget(realDoc, ["DOMContentLoaded"]);
  const window = wrapTarget(realWin, realDoc.readyState === "complete" ? ["load", "DOMContentLoaded"] : ["DOMContentLoaded"]);
  const setTimeout = (fn, ms, ...a) => { const id = realWin.setTimeout(fn, ms, ...a); timers.push(["t", id]); return id; };
  const setInterval = (fn, ms, ...a) => { const id = realWin.setInterval(fn, ms, ...a); timers.push(["i", id]); return id; };
  const requestAnimationFrame = (fn) => { const id = realWin.requestAnimationFrame(fn); frames.push(id); return id; };

  // Minimal jQuery replacement for the few calls main.js made.
  const $ = (arg) => {
    if (arg === realDoc || arg === document) return { ready: (fn) => fn() };
    const els = typeof arg === "string" ? [...realDoc.querySelectorAll(arg)] : [arg];
    return {
      click(fn) { els.forEach((el) => el.addEventListener("click", fn)); return this; },
      toggleClass(c) { els.forEach((el) => el.classList.toggle(c)); return this; },
      fancybox(opts) { Fancybox.bind("[data-fancybox]", opts || {}); return this; },
    };
  };

  try {
// ======================= original main.js =======================
// intialization plugins
$(document).ready(function () {

    //animation icon toggler of navbar
    $(`.navbar-toggler`).click(function() {
        $(`.navbar-toggler`).toggleClass(`active`);
    });

    //fancybox
    $("[data-fancybox]").fancybox({
        selector: '[data-fancybox="images"]',
        // loop: true
    });

    //  loader 
    // $(window).on("load", function() {
    //     $("#preloader").addClass("isdone");
    // });

});

// Scroll reveals are driven by GSAP/ScrollTrigger so motion stays consistent
// across pages and can be tuned independently of the legacy animate.css classes.
function initGsapReveals() {
    const elements = [...document.querySelectorAll(".gsap-reveal")];
    if (!elements.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    elements.forEach((element) => {
        const isZoom = element.classList.contains("zoomIn");
        const isFocus = element.classList.contains("text-focus-in");
        const delay = Number.parseFloat(element.dataset.gsapDelay || "0") || 0;
        const duration = Number.parseFloat(element.dataset.gsapDuration || "0.82") || 0.82;
        const from = {
            autoAlpha: 0,
            y: isZoom ? 12 : isFocus ? 8 : 22,
            scale: isZoom ? 0.94 : 1,
            ...(isFocus ? { filter: "blur(7px)" } : {}),
        };

        gsap.fromTo(element, from, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration,
            delay,
            ease: "power3.out",
            clearProps: "filter",
            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
            },
        });
    });
}

initGsapReveals();

// Swiper
$(document).ready(function () {

    //////////////////// categ_swiper  ////////////////////
    var swiper = new Swiper('.categ_sec .categ_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        // autoplay: {
        //     delay: 2500,
        // },
        navigation: {
            nextEl: '.categ_sec .swiper-button-next',
            prevEl: '.categ_sec .swiper-button-prev',
        },
        pagination: {
            el: '.categ_sec .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
        }
    });

    //////////////////// prods_swiper  ////////////////////
    var swiper = new Swiper('.best_seller_sec .prods_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        // autoplay: {
        //     delay: 2500,
        // },
        navigation: {
            nextEl: '.best_seller_sec .swiper-button-next',
            prevEl: '.best_seller_sec .swiper-button-prev',
        },
        pagination: {
            el: '.best_seller_sec .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
        }
    });

    //////////////////// recentProd_swiper  ////////////////////
    var swiper = new Swiper('.recent_products_sec .recentProd_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        // autoplay: {
        //     delay: 2500,
        // },
        navigation: {
            nextEl: '.recent_products_sec .swiper-button-next',
            prevEl: '.recent_products_sec .swiper-button-prev',
        },
        pagination: {
            el: '.recent_products_sec .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
        }
    });

    // Testimonials Swiper
    var reviewsSection = document.querySelector(".testimonials_sec");

    if (reviewsSection && typeof Swiper !== "undefined") {
        var reviewsSlider = reviewsSection.querySelector("[data-reviews-slider]");

        if (reviewsSlider && !reviewsSlider.swiper) {
            var reviewsSlides = reviewsSlider.querySelectorAll(
                ".swiper-wrapper > .swiper-slide"
            );

            var reviewsPrev = reviewsSection.querySelector("[data-reviews-prev]");
            var reviewsNext = reviewsSection.querySelector("[data-reviews-next]");
            var reviewsCurrent = reviewsSection.querySelector("[data-reviews-current]");
            var reviewsTotal = reviewsSection.querySelector("[data-reviews-total]");
            var reviewsProgress = reviewsSection.querySelector("[data-reviews-progress]");
            var reviewsProgressBar = reviewsSection.querySelector(".reviews_progress");

            var reviewsSwiper = new Swiper(reviewsSlider, {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: 0,
                speed: 600,
                loop: reviewsSlides.length > 1,
                autoplay: reviewsSlides.length > 1 ? {
                    delay: 5000,
                    disableOnInteraction: false
                } : false,
                on: {
                    init: function () {
                        updateReviewsControls(this);
                    },
                    slideChange: function () {
                        updateReviewsControls(this);
                    }
                }
            });

            function updateReviewsControls(swiper) {
                var total = reviewsSlides.length;
                var current = total ? swiper.realIndex + 1 : 0;
                var progress = total ? (current / total) * 100 : 0;

                if (reviewsCurrent) {
                    reviewsCurrent.textContent = current;
                }

                if (reviewsTotal) {
                    reviewsTotal.textContent = total;
                }

                if (reviewsProgress) {
                    reviewsProgress.style.width = progress + "%";
                }

                if (reviewsProgressBar) {
                    reviewsProgressBar.setAttribute("aria-valuemax", total);
                    reviewsProgressBar.setAttribute("aria-valuenow", current);
                }
            }

            if (reviewsPrev) {
                reviewsPrev.addEventListener("click", function () {
                    reviewsSwiper.slidePrev();
                });
            }

            if (reviewsNext) {
                reviewsNext.addEventListener("click", function () {
                    reviewsSwiper.slideNext();
                });
            }
        }
    }

    //////////////////// Swiper ////////////////////
    // var swiper = new Swiper('.swiper-container', {
    //     speed: 900,
    //     slidesPerView: 1,
    //     spaceBetween: 15,
    //     navigation: {
    //         nextEl: '.swiper-button-next',
    //         prevEl: '.swiper-button-prev',
    //     },
    //     pagination: {
    //         el: '.swiper-pagination',
    //         clickable: true
    //     },
    //     breakpoints: {
    //         640: {
    //             slidesPerView: 2,
    //             spaceBetween: 20,
    //         },
    //         768: {
    //             slidesPerView: 3,
    //             spaceBetween: 20,
    //         },
    //         1024: {
    //             slidesPerView: 5,
    //             spaceBetween: 20,
    //         },
    //     }
    // });

});

// product_imgs in prod_det_pg
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".prod_det_pg .product_imgs").forEach(function (gallery) {
        const thumbsElement = gallery.querySelector(".gallery-thumbs");
        const mainElement = gallery.querySelector(".gallery-top");

        if (
            !thumbsElement ||
            !mainElement ||
            typeof Swiper === "undefined" ||
            mainElement.swiper
        ) {
            return;
        }

        const thumbsSwiper = new Swiper(thumbsElement, {
            slidesPerView: 4,
            spaceBetween: 8,
            watchSlidesProgress: true,
            slideToClickedSlide: true
        });

        new Swiper(mainElement, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 500,
            thumbs: {
                swiper: thumbsSwiper
            }
        });
    });
});

// quantity
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".prod_det_pg").forEach(function (product) {
        const quantityInput = product.querySelector(".quantity_input");
        const quantityButtons = product.querySelectorAll("[data-quantity]");
        const packageInputs = product.querySelectorAll('input[name="product_package"]');
        const totalPrice = product.querySelector(".total_price");

        if (!quantityInput || !totalPrice) return;

        function getSelectedPrice() {
            const selectedPackage = product.querySelector(
                'input[name="product_package"]:checked'
            );

            if (!selectedPackage) return 12;

            const packageChoice = selectedPackage.closest(".package_choice");
            const priceText = packageChoice?.querySelector(
                ".package_choice_content > span"
            )?.textContent || "";

            const match = priceText.match(/[\d,.]+/);

            return match ? Number(match[0].replace(/,/g, "")) : 12;
        }

        function updateTotal() {
            let quantity = parseInt(quantityInput.value, 10);

            if (!Number.isFinite(quantity) || quantity < 1) {
                quantity = 1;
            }

            quantityInput.value = quantity;
            totalPrice.textContent = (getSelectedPrice() * quantity).toFixed(2);
        }

        quantityButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const currentQuantity = parseInt(quantityInput.value, 10) || 1;

                if (button.dataset.quantity === "plus") {
                    quantityInput.value = currentQuantity + 1;
                } else if (button.dataset.quantity === "minus") {
                    quantityInput.value = Math.max(1, currentQuantity - 1);
                }

                updateTotal();
            });
        });

        quantityInput.addEventListener("change", updateTotal);

        quantityInput.addEventListener("input", function () {
            if (quantityInput.value !== "") {
                const quantity = Number(quantityInput.value);

                if (Number.isInteger(quantity) && quantity >= 1) {
                    updateTotal();
                }
            }
        });

        packageInputs.forEach(function (input) {
            input.addEventListener("change", updateTotal);
        });

        updateTotal();
    });
});

// =====================  GSAP Smooth Scrolling =====================

(() => {
    "use strict";

    function initSmoothScrolling() {
        if (
            !window.gsap ||
            !window.ScrollTrigger ||
            !window.ScrollSmoother
        ) {
            return;
        }

        const wrapper = document.querySelector("#smooth-wrapper");
        const content = document.querySelector("#smooth-content");

        if (!wrapper || !content) return;

        const { gsap, ScrollTrigger, ScrollSmoother } = window;

        gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

        if (ScrollSmoother.get()) return;

        ScrollSmoother.create({
            wrapper: wrapper,
            content: content,
            smooth: 1.2,
            effects: true,
            normalizeScroll: true,
            ignoreMobileResize: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initSmoothScrolling,
            { once: true }
        );
    } else {
        initSmoothScrolling();
    }
})();

/* Prevent ScrollSmoother from handling all Bootstrap Modals */
(() => {
    "use strict";

    let smoother = null;

    document.addEventListener("show.bs.modal", function (event) {
        if (!event.target.matches(".modal")) return;

        if (!window.ScrollSmoother) return;

        smoother = ScrollSmoother.get();

        if (smoother) {
            smoother.paused(true);
        }
    });

    document.addEventListener("hidden.bs.modal", function (event) {
        if (!event.target.matches(".modal")) return;

        // Keep scrolling paused if another modal is still open.
        if (document.querySelector(".modal.show")) return;

        smoother = window.ScrollSmoother?.get();

        if (smoother) {
            smoother.paused(false);

            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
        }
    });
})();

// ===================== Title Word Reveal =====================
(() => {
    "use strict";

    function initTitleWordReveal() {
        if (
            !window.gsap ||
            !window.ScrollTrigger ||
            !window.SplitText
        ) {
            return;
        }

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const { gsap, ScrollTrigger, SplitText } = window;

        gsap.registerPlugin(ScrollTrigger, SplitText);

        const titles = gsap.utils.toArray(".title-word-reveal");

        titles.forEach((title) => {
            if (title.dataset.wordRevealInitialized === "true") {
                return;
            }

            title.dataset.wordRevealInitialized = "true";

            const split = new SplitText(title, {
                type: "words",
                mask: "words",
                wordsClass: "title-word"
            });

            gsap.set(split.words, {
                transformPerspective: 900,
                transformOrigin: "50% 100%"
            });

            gsap.fromTo(
                split.words,
                {
                    yPercent: 115,
                    rotationX: -65,
                    rotationZ: 2,
                    opacity: 0
                },
                {
                    yPercent: 0,
                    rotationX: 0,
                    rotationZ: 0,
                    opacity: 1,
                    duration: 1.15,
                    stagger: {
                        each: 0.085,
                        from: "start"
                    },
                    ease: "power4.out",
                    overwrite: "auto",
                    scrollTrigger: {
                        trigger: title,
                        start: "top 86%",
                        once: true
                    },
                    onComplete: () => {
                        split.revert();
                    }
                }
            );
        });

        ScrollTrigger.refresh();
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initTitleWordReveal,
            { once: true }
        );
    } else {
        initTitleWordReveal();
    }
})();

// ===================== Product Scroll Animation in Features Section =====================
// (() => {
//     "use strict";

//     function initProductScroll() {
//         const section = document.querySelector("[data-seq]");
//         const jar = section && section.querySelector("[data-jar]");

//         if (!section || !jar || !window.gsap || !window.ScrollTrigger) return;

//         if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

//         const gsap = window.gsap;
//         const ScrollTrigger = window.ScrollTrigger;

//         gsap.registerPlugin(ScrollTrigger);

//         const line = section.querySelector("[data-line]");
//         const cards = [...section.querySelectorAll("[data-card]")];
//         const finalJars = [...section.querySelectorAll("[data-fjar]")];
//         const floating = [...section.querySelectorAll("[data-fl]")];
//         const notes = [...section.querySelectorAll("[data-note]")];

//         /* ================= Animation Settings ================= */
//         const HOLD = 1.1;
//         const PATH_LEAD = 0.30;

//         // [Y % of section height, X %, rotation, width vw]
//         const jarKeys = [
//             [17.0, 45.7, -17, 33.5],
//             [42.8, 50.0, 0, 19.2],
//             [55.1, 50.0, 3, 19.2],
//             [67.5, 50.0, -2, 19.2]
//         ];

//         /* ================= Final Scene Settings ================= */
//         const FINAL = {
//             center: {
//                 x: 49.5,
//                 lidTop: 32.6,
//                 w: 28.1
//             },

//             sides: [
//                 { x: 37.0, lidTop: 22.8, w: 19.7, rot: 3 },
//                 { x: 63.3, lidTop: 22.8, w: 19.7, rot: -3 }
//             ],

//             // [x %, distance from bottom vw, width vw, rotation, blur px, z-index]
//             floaters: [
//                 [28.9, 15.9, 4.8, -10, 0, 4],
//                 [25.5, 8.8, 7.9, 8, 0, 4],
//                 [19.7, 13.6, 5.8, 15, 9, 4],
//                 [71.0, 16.2, 6.0, 12, 0, 0],
//                 [81.2, 15.2, 5.7, 5, 7, 4],
//                 [73.4, 4.0, 6.3, -75, 0, 4]
//             ],

//             // [left %, distance from bottom vw, width vw]
//             notes: [
//                 [67.3, 32.6, 10.1],
//                 [12.95, 25.4, 11.2]
//             ]
//         };

//         const baseWidth = jarKeys[0][3];

//         const getX = (p) => (section.offsetWidth * p) / 100;
//         const getY = (p) => (section.offsetHeight * p) / 100;
//         const getScale = (key) => key[3] / baseWidth;

//         const readRot = (el) =>
//             parseFloat(getComputedStyle(el).getPropertyValue("--rot")) || 0;

//         /* ================= SVG Path Drawing ================= */
//         const SAMPLES = 500;

//         let pathLen = 0;
//         let runMax = [];
//         let vbH = 2716;

//         if (line && line.getTotalLength) {
//             try {
//                 pathLen = line.getTotalLength();

//                 const viewBox = line.ownerSVGElement.viewBox.baseVal;
//                 vbH = viewBox && viewBox.height ? viewBox.height : 2716;

//                 let maxY = -Infinity;

//                 for (let i = 0; i <= SAMPLES; i++) {
//                     maxY = Math.max(
//                         maxY,
//                         line.getPointAtLength((pathLen * i) / SAMPLES).y / vbH
//                     );

//                     runMax.push(maxY);
//                 }

//                 line.style.strokeDasharray = pathLen + " " + (pathLen + 10);
//                 line.style.strokeDashoffset = pathLen;
//             } catch (error) {
//                 pathLen = 0;
//             }
//         }

//         function drawTo(fracY) {
//             if (!pathLen) return;

//             let low = 0;
//             let high = SAMPLES;

//             while (low < high) {
//                 const mid = (low + high) >> 1;

//                 if (runMax[mid] >= fracY) {
//                     high = mid;
//                 } else {
//                     low = mid + 1;
//                 }
//             }

//             line.style.strokeDashoffset =
//                 pathLen * (1 - low / SAMPLES);
//         }

//         /* ================= Jar Dimensions ================= */
//         const IMG_RATIO = 555 / 445;

//         const getK = () =>
//             window.innerWidth < 768 ? 1.55 : 1;

//         /* ================= Final Scene Layout ================= */
//         function layoutFinal() {
//             const K = getK();

//             jar.style.width = baseWidth * K + "vw";
//             jar.style.zIndex = 2;

//             finalJars.forEach((el, i) => {
//                 const config = FINAL.sides[i] || FINAL.sides[0];

//                 Object.assign(el.style, {
//                     left: config.x + "%",
//                     top: "calc(100% - " + config.lidTop * K + "vw)",
//                     width: config.w * K + "vw",
//                     bottom: "auto",
//                     translate: "-50% 0",
//                     zIndex: 1
//                 });
//             });

//             floating.forEach((el, i) => {
//                 const config = FINAL.floaters[i];

//                 if (!config) return;

//                 Object.assign(el.style, {
//                     left: config[0] + "%",
//                     top: "calc(100% - " + config[1] * K + "vw)",
//                     width: config[2] * K + "vw",
//                     translate: "-50% -50%",
//                     zIndex: config[5]
//                 });

//                 el.style.setProperty("--rot", config[3] + "deg");
//                 el.style.setProperty("--blur", config[4] + "px");

//                 el.style.filter = config[4]
//                     ? "blur(" + config[4] + "px)"
//                     : "none";
//             });

//             notes.forEach((el, i) => {
//                 const config = FINAL.notes[i];

//                 if (!config) return;

//                 Object.assign(el.style, {
//                     left: config[0] + "%",
//                     top: "calc(100% - " + config[1] * K + "vw)",
//                     width: config[2] * K + "vw",
//                     zIndex: 4
//                 });
//             });
//         }

//         let ctx = null;

//         /* ================= Build Scroll Animations ================= */
//         function build() {
//             if (ctx) {
//                 ctx.revert();
//             }

//             layoutFinal();

//             ctx = gsap.context(() => {
//                 const H = section.offsetHeight;
//                 const vh = window.innerHeight;
//                 const D = H - vh / 2;

//                 const K = getK();
//                 const vwPx = section.offsetWidth / 100;

//                 const stickyKey = [
//                     (D / H) * 100,
//                     50,
//                     0,
//                     jarKeys[3][3]
//                 ];

//                 // Final jar position, measured from the bottom of the section.
//                 const finalYpx = () =>
//                     H -
//                     (FINAL.center.lidTop -
//                         (FINAL.center.w * IMG_RATIO) / 2) *
//                         K *
//                         vwPx;

//                 const finalKey = [
//                     0,
//                     FINAL.center.x,
//                     0,
//                     FINAL.center.w
//                 ];

//                 const keys = [...jarKeys, stickyKey];

//                 const T = (p) => (H * p) / 100;
//                 const first = keys[0];

//                 /* Initial jar position */
//                 gsap.set(jar, {
//                     xPercent: -50,
//                     yPercent: -50,
//                     x: getX(first[1]),
//                     y: getY(first[0]),
//                     rotation: first[2],
//                     scale: getScale(first),
//                     force3D: true
//                 });

//                 if (pathLen) {
//                     line.style.strokeDashoffset = pathLen;
//                 }

//                 /* ---------- Phase 1: Jar Journey ---------- */
//                 const main = gsap.timeline({
//                     defaults: {
//                         ease: "none"
//                     },

//                     scrollTrigger: {
//                         trigger: section,
//                         start: "top center",
//                         end: "bottom bottom",
//                         scrub: 1,
//                         invalidateOnRefresh: true
//                     }
//                 });

//                 const progress = { y: 0 };

//                 main.to(
//                     progress,
//                     {
//                         y: D,
//                         duration: D,

//                         onUpdate: () => {
//                             drawTo((progress.y + vh * PATH_LEAD) / H);
//                         }
//                     },
//                     0
//                 );

//                 keys.slice(1).forEach((key, i) => {
//                     const previous = keys[i];

//                     main.to(
//                         jar,
//                         {
//                             x: () => getX(key[1]),
//                             y: () => getY(key[0]),
//                             rotation: key[2],
//                             scale: () => getScale(key),
//                             duration: T(key[0]) - T(previous[0]),
//                             ease: i === 0 ? "sine.inOut" : "none"
//                         },
//                         T(previous[0])
//                     );
//                 });

//                 main.set({}, {}, D);

//                 /* ---------- Information Cards ---------- */
//                 cards.forEach((card, i) => {
//                     const direction = i % 2 === 0 ? 1 : -1;

//                     gsap.fromTo(
//                         card,
//                         {
//                             x: () => direction * window.innerWidth * 0.16,
//                             y: () => window.innerHeight * 0.22,
//                             opacity: 0,
//                             rotation: direction * 5
//                         },
//                         {
//                             x: 0,
//                             y: 0,
//                             opacity: 1,
//                             rotation: 0,
//                             ease: "power2.out",

//                             scrollTrigger: {
//                                 trigger: card,
//                                 start: "top 98%",
//                                 end: "top 60%",
//                                 scrub: 1,
//                                 invalidateOnRefresh: true
//                             }
//                         }
//                     );
//                 });

//                 /* ---------- Phase 2: Final Scene ---------- */
//                 const closing = gsap.timeline({
//                     defaults: {
//                         ease: "none"
//                     },

//                     scrollTrigger: {
//                         trigger: section,
//                         start: "bottom bottom",

//                         end: () =>
//                             "+=" + Math.round(window.innerHeight * HOLD),

//                         pin: true,
//                         pinSpacing: true,
//                         scrub: 1,
//                         invalidateOnRefresh: true
//                     }
//                 });

//                 /* Main jar moves to the center */
//                 closing.fromTo(
//                     jar,
//                     {
//                         x: () => getX(stickyKey[1]),
//                         y: () => getY(stickyKey[0]),
//                         rotation: stickyKey[2],
//                         scale: () => getScale(stickyKey)
//                     },
//                     {
//                         x: () => getX(finalKey[1]),
//                         y: () => finalYpx(),
//                         rotation: finalKey[2],
//                         scale: () => getScale(finalKey),
//                         duration: 0.5,
//                         ease: "power2.inOut",
//                         immediateRender: false
//                     },
//                     0.02
//                 );

//                 /* Finish drawing the path */
//                 if (pathLen) {
//                     closing.to(
//                         line,
//                         {
//                             strokeDashoffset: 0,
//                             duration: 0.6
//                         },
//                         0.02
//                     );
//                 }

//                 /* Side jars enter the final scene */
//                 if (finalJars.length) {
//                     closing.fromTo(
//                         finalJars,
//                         {
//                             y: () => window.innerHeight * 0.6,
//                             rotation: 0
//                         },
//                         {
//                             y: 0,
//                             rotation: (i) => (i % 2 === 0 ? 3 : -3),
//                             duration: 0.45,
//                             stagger: 0.1,
//                             ease: "power3.out",
//                             immediateRender: false
//                         },
//                         0.1
//                     );
//                 }

//                 /* Floating ingredients enter */
//                 if (floating.length) {
//                     closing.fromTo(
//                         floating,
//                         {
//                             y: () => window.innerHeight * 0.35,
//                             scale: 0.4,
//                             opacity: 0,

//                             rotation: (i, el) =>
//                                 readRot(el) + (i % 2 ? 60 : -60)
//                         },
//                         {
//                             y: 0,
//                             scale: 1,
//                             opacity: 1,

//                             rotation: (i, el) => readRot(el),

//                             duration: 0.4,
//                             stagger: 0.06,
//                             ease: "back.out(1.5)",
//                             immediateRender: false
//                         },
//                         0.35
//                     );
//                 }

//                 /* Final scene text */
//                 if (notes.length) {
//                     closing.fromTo(
//                         notes,
//                         {
//                             opacity: 0,
//                             y: 16
//                         },
//                         {
//                             opacity: 1,
//                             y: 0,
//                             duration: 0.2,
//                             stagger: 0.08,
//                             ease: "power2.out",
//                             immediateRender: false
//                         },
//                         0.62
//                     );
//                 }
//             }, section);
//         }

//         /* ================= Initialize ================= */
//         build();

//         ScrollTrigger.refresh();

//         /* Rebuild on resize */
//         let resizeTimer;
//         let lastWidth = window.innerWidth;
//         let lastHeight = window.innerHeight;

//         window.addEventListener("resize", () => {
//             clearTimeout(resizeTimer);

//             resizeTimer = setTimeout(() => {
//                 if (
//                     window.innerWidth !== lastWidth ||
//                     Math.abs(window.innerHeight - lastHeight) > 120
//                 ) {
//                     lastWidth = window.innerWidth;
//                     lastHeight = window.innerHeight;

//                     build();
//                     ScrollTrigger.refresh();
//                 }
//             }, 250);
//         });

//         window.addEventListener(
//             "load",
//             () => ScrollTrigger.refresh(),
//             { once: true }
//         );
//     }

//     if (document.readyState === "loading") {
//         document.addEventListener(
//             "DOMContentLoaded",
//             initProductScroll,
//             { once: true }
//         );
//     } else {
//         initProductScroll();
//     }
// })();
(() => {
  "use strict";

  function initProductScroll() {
    const section = document.querySelector("[data-seq]");
    const jar = section && section.querySelector("[data-jar]");
    if (!section || !jar || !window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const line = section.querySelector("[data-line]");
    const cards = [...section.querySelectorAll("[data-card]")];
    const foot = section.querySelector(".foot_img");   // صورة القفلة (العلبتين الجانبيتين + الفلفل + الأوراق + الأسهم)

    /* ================= الإعدادات ================= */
    const HOLD = 1.1;        // مدة تثبيت القفلة (× ارتفاع الشاشة من السكرول)
    const PATH_LEAD = 0.30;  // الباث بيترسم قدام الجار بمقدار (× ارتفاع الشاشة)

    // [Y % من طول السيكشن, X %, دوران, عرض vw] — جنب كل كارت
    const jarKeys = [
      [17.0, 45.7, -17, 33.5],
      [42.8, 50.0, 0, 19.2],
      [55.1, 50.0, 3, 19.2],
      [67.5, 50.0, -2, 19.2]
    ];

    /* ===== مشهد القفلة — مقاس من الديزاين (كل القيم بالـ vw من عرض السيكشن) ===== */
    const FINAL = {
      foot:   { w: 73.3, below: 2.6, x: 49.6 },        // صورة القفلة: عرضها / نازلة تحت أسفل السيكشن بكام / مكانها من الشمال %
      center: { x: 49.9, lidTop: 32.6, w: 29.2 }       // العلبة الوسط: مكانها % / ارتفاع الغطا عن الأسفل / عرضها
    };
    /* ============================================ */

    const IMG_RATIO = 555 / 445;                       // ارتفاع/عرض صورة العلبة
    const baseWidth = jarKeys[0][3];
    const getK = () => (window.innerWidth < 768 ? 1.55 : 1);   // تكبير على الموبايل
    const getX = (p) => (section.offsetWidth * p) / 100;
    const getY = (p) => (section.offsetHeight * p) / 100;
    const getScale = (k) => k[3] / baseWidth;

    /* الباث: نحسب مرة واحدة "أقصى Y وصلله الخط" عند كل نقطة، علشان نرسمه بالظبط لحد مكان الجار */
    const SAMPLES = 500;
    let pathLen = 0, runMax = [];
    if (line && line.getTotalLength) {
      try {
        pathLen = line.getTotalLength();
        const vb = line.ownerSVGElement.viewBox.baseVal;
        const vbH = vb && vb.height ? vb.height : 2716;
        let m = -Infinity;
        for (let i = 0; i <= SAMPLES; i++) {
          m = Math.max(m, line.getPointAtLength((pathLen * i) / SAMPLES).y / vbH);
          runMax.push(m);
        }
        line.style.strokeDasharray = pathLen + " " + (pathLen + 10);
        line.style.strokeDashoffset = pathLen;
      } catch (e) { pathLen = 0; }
    }
    let lastIdx = -1;
    function drawTo(fracY) {
      if (!pathLen) return;
      let lo = 0, hi = SAMPLES;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (runMax[mid] >= fracY) hi = mid; else lo = mid + 1; }
      if (lo === lastIdx) return;                     // مفيش تغيير = مفيش إعادة رسم (أخف على المتصفح)
      lastIdx = lo;
      line.style.strokeDashoffset = pathLen * (1 - lo / SAMPLES);
    }

    // حجم العلبة وصورة القفلة بيتحددوا من هنا (مفيش اعتماد على الـ CSS)
    function layoutFinal() {
      const K = getK();
      jar.style.width = baseWidth * K + "vw";
      jar.style.zIndex = 2;
      if (foot) {
        foot.style.transform = "none";
        Object.assign(foot.style, { position: "absolute", left: FINAL.foot.x + "%", bottom: -FINAL.foot.below * K + "vw",
                                    width: FINAL.foot.w * K + "vw", maxWidth: "none", height: "auto", zIndex: 1 });
      }
    }

    let ctx = null;

    function build() {
      if (ctx) ctx.revert();
      layoutFinal();
      lastIdx = -1;

      ctx = gsap.context(() => {
        const H = section.offsetHeight;
        const vh = window.innerHeight;
        const K = getK(), vwPx = section.offsetWidth / 100;
        const D = H - vh / 2;                          // مسافة رحلة العلبة مع الكروت (بالبيكسل)
        const hold = Math.round(vh * HOLD);            // مسافة تثبيت القفلة (بالبيكسل)
        const stickyKey = [(D / H) * 100, 50, 0, jarKeys[3][3]];
        const keys = [...jarKeys, stickyKey];
        const T = (p) => (H * p) / 100;                // نسبة → زمن (بيكسل)
        const first = keys[0];
        // مركز العلبة الوسط في الوضع النهائي = أسفل السيكشن − (ارتفاع الغطا عن الأسفل − نص ارتفاع العلبة)
        const finalY = () => H - (FINAL.center.lidTop - (FINAL.center.w * IMG_RATIO) / 2) * K * vwPx;

        gsap.set(jar, { xPercent: -50, yPercent: -50, x: getX(first[1]), y: getY(first[0]),
                        rotation: first[2], scale: getScale(first), force3D: true });
        if (foot) gsap.set(foot, { xPercent: -50, y: () => vh * 0.55, opacity: 0, force3D: true });
        if (pathLen) line.style.strokeDashoffset = pathLen;

        /* ===== تايم لاين واحد بيتحكم في كل حاجة (الرحلة + القفلة) — ده اللي بيمنع التهنيج ===== */
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top center",
            end: () => "bottom bottom-=" + hold,       // لحد آخر مدة التثبيت
            scrub: 1,
            invalidateOnRefresh: true
          }
        });

        // 1) الباث بيترسم لحد مكان العلبة
        const prog = { y: 0 };
        tl.to(prog, { y: D, duration: D, onUpdate: () => drawTo((prog.y + vh * PATH_LEAD) / H) }, 0);

        // 2) العلبة تتحرك بين المواضع جنب الكروت
        keys.slice(1).forEach((k, i) => {
          const prev = keys[i];
          tl.to(jar, { x: () => getX(k[1]), y: () => getY(k[0]), rotation: k[2], scale: () => getScale(k),
                       duration: T(k[0]) - T(prev[0]), ease: i === 0 ? "sine.inOut" : "none" }, T(prev[0]));
        });

        // 3) القفلة: العلبة تكبر وتستقر في النص + الباث يكمل + صورة القفلة تطلع (كله بعد D)
        tl.to(jar, { x: () => getX(FINAL.center.x), y: () => finalY(), rotation: 0, scale: () => FINAL.center.w / baseWidth,
                     duration: hold * 0.5, ease: "power2.inOut" }, D + hold * 0.02);
        if (pathLen) tl.to(line, { strokeDashoffset: 0, duration: hold * 0.6 }, D + hold * 0.02);
        if (foot) tl.to(foot, { y: 0, opacity: 1, duration: hold * 0.5, ease: "power3.out" }, D + hold * 0.1);
        tl.set({}, {}, D + hold);

        /* ===== التثبيت (بدون أنيميشن) — anticipatePin بيمنع النطة وقت بداية التثبيت ===== */
        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          end: () => "+=" + hold,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        });

        /* ---------- كروت المعلومات ---------- */
        cards.forEach((card, i) => {
          const dir = i % 2 === 0 ? 1 : -1;
          gsap.fromTo(card,
            { x: () => dir * window.innerWidth * 0.16, y: () => window.innerHeight * 0.22, opacity: 0, rotation: dir * 5 },
            { x: 0, y: 0, opacity: 1, rotation: 0, ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 98%", end: "top 60%", scrub: 1, invalidateOnRefresh: true } });
        });
      }, section);
    }

    build();
    ScrollTrigger.refresh();

    let t, lw = window.innerWidth, lh = window.innerHeight;
    window.addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        if (window.innerWidth !== lw || Math.abs(window.innerHeight - lh) > 120) {
          lw = window.innerWidth; lh = window.innerHeight; build(); ScrollTrigger.refresh();
        }
      }, 250);
    });
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initProductScroll, { once: true });
  else initProductScroll();
})();

// ===================== HERO 3D =====================
$(document).ready(function () {
    const stage = document.getElementById('heroStage');

    if (!stage || typeof gsap === 'undefined') return;

    const header = document.querySelector('.header');
    const viewers = [...stage.querySelectorAll('.can-mv')];
    const cardsEl = [...stage.querySelectorAll('.prod-card')];

    const layers = {
        back: document.getElementById('vecBack'),
        front: document.getElementById('vecFront')
    };

    const CAN_RADIUS = '125%';

    const THEMES = [
        { i: '#6f8a78', m: '#3f5a4a', o: '#1F3328' },
        { i: '#7b7560', m: '#4a4638', o: '#201e17' },
        { i: '#6f9060', m: '#3c5a36', o: '#182717' }
    ];

    const VEC = {
        "1": [
            { "f": "images/vectors/p1-1.png", "x": 69.02, "y": 18.96, "w": 102 },
            { "f": "images/vectors/p1-2.png", "x": 7.34, "y": 29.28, "w": 93 },
            { "f": "images/vectors/p1-3.png", "x": 24.51, "y": 33.69, "w": 64 },
            { "f": "images/vectors/p1-4.png", "x": 79.08, "y": 41.31, "w": 126 },
            { "f": "images/vectors/p1-5.png", "x": 37.8, "y": 58.69, "w": 118 },
            { "f": "images/vectors/p1-6.png", "x": 92.08, "y": 67.02, "w": 121 }
        ],
        "2": [
            { "f": "images/vectors/p2-1.png", "x": 69.02, "y": 21.78, "w": 98 },
            { "f": "images/vectors/p2-2.png", "x": 7.17, "y": 30.94, "w": 98 },
            { "f": "images/vectors/p2-3.png", "x": 24.28, "y": 36.43, "w": 76 },
            { "f": "images/vectors/p2-4.png", "x": 79.31, "y": 43.89, "w": 126 },
            { "f": "images/vectors/p2-5.png", "x": 37.86, "y": 60.24, "w": 111 },
            { "f": "images/vectors/p2-6.png", "x": 91.97, "y": 68.16, "w": 99 }
        ],
        "3": [
            { "f": "images/vectors/p3-1.png", "x": 69.94, "y": 22.73, "w": 90 },
            { "f": "images/vectors/p3-2.png", "x": 7.31, "y": 32.15, "w": 101 },
            { "f": "images/vectors/p3-3.png", "x": 26.14, "y": 40.17, "w": 77 },
            { "f": "images/vectors/p3-4.png", "x": 80.64, "y": 45.29, "w": 103 },
            { "f": "images/vectors/p3-5.png", "x": 38.36, "y": 61.57, "w": 106 },
            { "f": "images/vectors/p3-6.png", "x": 91.93, "y": 68.9, "w": 106 }
        ]
    };

    const VEC_W = {
        "1": 865,
        "2": 865,
        "3": 855
    };

    const FRONT_MIN_W = 105;
    const FLOAT_DUR = [5, 7, 6, 8, 5.5, 6.5];

    let current = 0;
    let isSwitching = false;
    let switchSpin = 0;

    let mouse = {
        x: 0,
        y: 0,
        px: -9999,
        py: -9999
    };

    let cur = {
        x: 0,
        y: 0
    };

    let sprites = [];

    // Preload vector images.
    Object.values(VEC).flat().forEach(function (vector) {
        const image = new Image();
        image.src = vector.f;
    });

    function buildSprites(productIndex) {
        Object.values(layers).forEach(function (layer) {
            if (layer) layer.innerHTML = '';
        });

        sprites = VEC[productIndex + 1].map(function (vector, index) {
            const element = document.createElement('img');

            element.className = 'vec';
            element.src = vector.f;
            element.alt = '';

            element.style.width =
                (vector.w / VEC_W[productIndex + 1] * 100) + '%';

            element.style.left = vector.x + '%';
            element.style.top = vector.y + '%';

            const targetLayer =
                vector.w >= FRONT_MIN_W ? layers.front : layers.back;

            if (targetLayer) {
                targetLayer.appendChild(element);
            }

            return {
                el: element,
                i: index,
                depth: 0.4 + vector.w / 120,
                bx: 0,
                by: 0,
                rx: 0,
                ry: 0,
                rot: (Math.random() - 0.5) * 30,
                sc: 0,
                op: 0
            };
        });

        // Animate the initial appearance.
        sprites.forEach(function (sprite, index) {
            gsap.to(sprite, {
                sc: 1,
                op: 1,
                duration: 1,
                delay: 0.6 + index * 0.1,
                ease: 'back.out(1.6)'
            });
        });
    }

    buildSprites(0);

    window.addEventListener('mousemove', function (event) {
        mouse.x = event.clientX / window.innerWidth - 0.5;
        mouse.y = event.clientY / window.innerHeight - 0.5;

        mouse.px = event.clientX;
        mouse.py = event.clientY;
    });

    function goTo(index) {
        index = (index + viewers.length) % viewers.length;

        if (isSwitching || index === current) return;

        isSwitching = true;

        const previous = current;
        current = index;

        cardsEl.forEach(function (card, cardIndex) {
            card.classList.toggle('active', cardIndex === index);
        });

        // Background theme transition.
        const theme = THEMES[index];

        if (header) {
            gsap.to(header, {
                '--h-inner': theme.i,
                '--h-mid': theme.m,
                '--h-outer': theme.o,
                duration: 1.5,
                ease: 'power2.inOut'
            });
        }

        // Rotate and blur the product model.
        const spin = {
            val: 0,
            blur: 0
        };

        const applySpin = function () {
            switchSpin = spin.val;

            viewers.forEach(function (viewer) {
                viewer.style.filter =
                    `blur(${spin.blur}px) drop-shadow(0 30px 40px rgba(0,0,0,.35))`;
            });
        };

        gsap.to(spin, {
            val: 360,
            blur: 15,
            duration: 0.6,
            ease: 'power2.in',
            onUpdate: applySpin,
            onComplete: function () {
                viewers.forEach(function (viewer, viewerIndex) {
                    viewer.classList.toggle(
                        'active',
                        viewerIndex === index
                    );
                });

                gsap.to(spin, {
                    val: 720,
                    blur: 0,
                    duration: 1.5,
                    ease: 'back.out(0.7)',
                    onUpdate: applySpin,
                    onComplete: function () {
                        switchSpin = 0;

                        viewers.forEach(function (viewer) {
                            viewer.style.filter = '';
                        });
                    }
                });
            }
        });

        // Transition the vector images.
        const rect = viewers[previous].getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const oldSprites = sprites;
        let completed = 0;

        oldSprites.forEach(function (sprite, spriteIndex) {
            const spriteRect = sprite.el.getBoundingClientRect();

            const dx =
                centerX -
                (spriteRect.left + spriteRect.width / 2) +
                sprite.bx;

            const dy =
                centerY -
                (spriteRect.top + spriteRect.height / 2) +
                sprite.by;

            const newPosition = {
                x: (Math.random() - 0.5) * 60,
                y: (Math.random() - 0.5) * 60
            };

            const timeline = gsap.timeline();

            timeline
                .to(sprite, {
                    bx: dx,
                    by: dy,
                    rot: sprite.rot + 45,
                    sc: 0.1,
                    op: 0,
                    duration: 0.5,
                    ease: 'power2.in'
                })
                .add(function () {
                    const vector = VEC[index + 1][spriteIndex];

                    sprite.el.src = vector.f;

                    sprite.el.style.width =
                        (vector.w / VEC_W[index + 1] * 100) + '%';

                    sprite.el.style.left = vector.x + '%';
                    sprite.el.style.top = vector.y + '%';

                    const targetLayer =
                        vector.w >= FRONT_MIN_W
                            ? layers.front
                            : layers.back;

                    if (targetLayer) {
                        targetLayer.appendChild(sprite.el);
                    }

                    sprite.depth = 0.4 + vector.w / 120;
                })
                .to(sprite, {
                    duration: 0.3
                })
                .to(sprite, {
                    bx: newPosition.x,
                    by: newPosition.y,
                    rot: sprite.rot + 90,
                    sc: 1,
                    op: 1,
                    duration: 0.9,
                    ease: 'back.out(1.5)',
                    onComplete: function () {
                        sprite.rx = 0;
                        sprite.ry = 0;

                        completed++;

                        if (completed === oldSprites.length) {
                            isSwitching = false;
                        }
                    }
                });
        });
    }

    cardsEl.forEach(function (card, index) {
        card.addEventListener('click', function () {
            goTo(index);
        });
    });

    const nextButton = document.getElementById('heroNext');
    const previousButton = document.getElementById('heroPrev');

    if (nextButton) {
        nextButton.addEventListener('click', function () {
            goTo(current + 1);
        });
    }

    if (previousButton) {
        previousButton.addEventListener('click', function () {
            goTo(current - 1);
        });
    }

    function tick() {
        const time = Date.now() * 0.001;

        cur.x += (mouse.x - cur.x) * 0.05;
        cur.y += (mouse.y - cur.y) * 0.05;

        // Product model follows the cursor.
        const orbit =
            `${cur.x * 40 + switchSpin}deg ${90 + cur.y * 20}deg ${CAN_RADIUS}`;

        viewers.forEach(function (viewer) {
            viewer.cameraOrbit = orbit;
        });

        // Parallax between vector layers.
        if (layers.front) {
            layers.front.style.translate =
                `${cur.x * 50}px ${cur.y * 50}px`;
        }

        if (layers.back) {
            layers.back.style.translate =
                `${cur.x * -30}px ${cur.y * -30}px`;
        }

        sprites.forEach(function (sprite, index) {
            if (!isSwitching) {
                const rect = sprite.el.getBoundingClientRect();

                const dx =
                    mouse.px - (rect.left + rect.width / 2);

                const dy =
                    mouse.py - (rect.top + rect.height / 2);

                const distance = Math.hypot(dx, dy) || 1;

                let targetX = 0;
                let targetY = 0;

                if (distance < 400) {
                    const force = (400 - distance) / 400;

                    targetX = dx / distance * force * -80;
                    targetY = dy / distance * force * -80;
                }

                sprite.rx += (targetX - sprite.rx) * 0.1;
                sprite.ry += (targetY - sprite.ry) * 0.1;
            }

            const phase =
                (time + index * 0.7) *
                (Math.PI * 2 / FLOAT_DUR[index % 6]);

            const floatY = Math.sin(phase) * 15;
            const floatRotation = Math.cos(phase) * 6;

            sprite.el.style.opacity = sprite.op;

            sprite.el.style.transform =
                `translate(-50%,-50%) ` +
                `translate(${sprite.bx + sprite.rx}px,${sprite.by + sprite.ry + floatY}px) ` +
                `rotate(${sprite.rot + floatRotation + sprite.rx * 0.3}deg) ` +
                `scale(${sprite.sc})`;
        });

        requestAnimationFrame(tick);
    }

    tick();
});

/* Product List Preview Animation */
(() => {
    "use strict";

    const initProductPreview = () => {
        const list = document.querySelector("[data-list]");

        if (!list || list.dataset.previewInitialized === "true") return;

        const section = list.closest("[data-products-section]") || list.parentElement;
        const rows = [...list.querySelectorAll(".row")];
        const stage = list.querySelector("[data-stage]");
        const pvs = stage ? [...stage.querySelectorAll(".pv")] : [];
        const pills = section ? [...section.querySelectorAll(".pill")] : [];

        if (!rows.length) return;

        list.dataset.previewInitialized = "true";

        // Entrance animation
        if (window.gsap) {
            window.gsap.from(rows, {
                y: 24,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.05,
                delay: 0.1
            });
        }

        // Filters
        pills.forEach((pill) => {
            pill.addEventListener("click", () => {
                pills.forEach((item) => {
                    item.classList.toggle("is-active", item === pill);
                    item.setAttribute("aria-pressed", String(item === pill));
                });

                const filter = pill.dataset.filter;
                let index = 0;

                rows.forEach((row) => {
                    const visible =
                        filter === "all" ||
                        row.dataset.group === filter;

                    row.hidden = !visible;

                    if (visible) {
                        const number = row.querySelector(".num");

                        if (number) {
                            index++;
                            number.textContent = String(index).padStart(2, "0");
                        }
                    }
                });

                if (window.gsap) {
                    window.gsap.fromTo(
                        rows.filter((row) => !row.hidden),
                        { y: 18, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.55,
                            ease: "power3.out",
                            stagger: 0.04,
                            clearProps: "transform"
                        }
                    );
                }
            });
        });

        // Hover preview
        if (
            !stage ||
            !pvs.length ||
            !window.gsap ||
            !window.gsap.quickTo ||
            !window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
            return;
        }

        const gsap = window.gsap;

        const HOME_X = 0.345;
        const FOLLOW = 0.14;
        const GLIDE = 0.65;
        const TILT_BY_SPEED = 0.35;

        gsap.set(stage, {
            xPercent: -50,
            yPercent: -50,
            opacity: 0
        });

        const moveX = gsap.quickTo(stage, "x", {
            duration: GLIDE,
            ease: "power3.out"
        });

        const moveY = gsap.quickTo(stage, "y", {
            duration: GLIDE,
            ease: "power3.out"
        });

        const rotateStage = gsap.quickTo(stage, "rotation", {
            duration: 0.6,
            ease: "power3.out"
        });

        let activePreview = null;
        let previewVisible = false;
        let tilt = 0;
        let hideTimer;

        const getTarget = (row, mouseX) => {
            const width = list.offsetWidth;
            const home = width * HOME_X;

            return {
                x: home + (mouseX - home) * FOLLOW,
                y: row.offsetTop + row.offsetHeight / 2
            };
        };

        const showPreview = (id) => {
            const nextPreview = pvs.find(
                (preview) => preview.dataset.pv === id
            );

            if (!nextPreview || nextPreview === activePreview) return;

            if (activePreview) {
                gsap.to(activePreview, {
                    opacity: 0,
                    scale: 0.75,
                    duration: 0.25,
                    ease: "power2.in",
                    overwrite: true
                });
            }

            activePreview = nextPreview;
            tilt = parseFloat(nextPreview.dataset.tilt) || 0;

            gsap.fromTo(
                nextPreview,
                { opacity: 0, scale: 0.55, rotation: -14 },
                {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 0.6,
                    ease: "back.out(1.7)",
                    overwrite: true
                }
            );
        };

        rows.forEach((row) => {
            row.addEventListener("mouseenter", (event) => {
                clearTimeout(hideTimer);
                row.classList.remove("was-hover");

                const rect = list.getBoundingClientRect();
                const target = getTarget(
                    row,
                    event.clientX - rect.left
                );

                if (!previewVisible) {
                    gsap.set(stage, {
                        x: target.x,
                        y: target.y
                    });

                    gsap.to(stage, {
                        opacity: 1,
                        duration: 0.3
                    });

                    previewVisible = true;
                } else {
                    moveX(target.x);
                    moveY(target.y);
                }

                showPreview(row.dataset.pv);
                rotateStage(tilt);
            });

            row.addEventListener("mousemove", (event) => {
                const rect = list.getBoundingClientRect();
                const target = getTarget(
                    row,
                    event.clientX - rect.left
                );

                moveX(target.x);
                moveY(target.y);

                rotateStage(
                    tilt +
                    gsap.utils.clamp(
                        -14,
                        14,
                        event.movementX * TILT_BY_SPEED
                    )
                );
            });

            row.addEventListener("mouseleave", () => {
                row.classList.add("was-hover");

                setTimeout(() => {
                    row.classList.remove("was-hover");
                }, 60);
            });
        });

        list.addEventListener("mouseleave", () => {
            hideTimer = setTimeout(() => {
                previewVisible = false;

                gsap.to(stage, {
                    opacity: 0,
                    duration: 0.35
                });

                if (activePreview) {
                    gsap.to(activePreview, {
                        opacity: 0,
                        scale: 0.7,
                        duration: 0.3
                    });

                    activePreview = null;
                }
            }, 80);
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initProductPreview,
            { once: true }
        );
    } else {
        initProductPreview();
    }
})();

/* video banner_sec */
document.addEventListener("DOMContentLoaded", () => {
    const video = document.querySelector(".banner_sec video");

    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.play().catch((error) => {
        console.error("Video autoplay failed:", error);
    });
});

/* selectedFilters in products page */
document.addEventListener("DOMContentLoaded", function () {
    const filterForm = document.getElementById("productFilter");
    const selectedFilters = document.getElementById("selectedFilters");

    if (!filterForm || !selectedFilters) return;

    const priceMin = filterForm.querySelector("#priceMin");
    const priceMax = filterForm.querySelector("#priceMax");

    function getFilterLabel(input) {
        const packageOption = input.closest(".package_option");

        if (packageOption) {
            return packageOption.querySelector("span")?.textContent.trim() || "";
        }

        if (input.name === "rating") {
            return input.closest(".rating_option")
                ?.querySelector(".rating_text")?.textContent.trim() || "";
        }

        if (input.id === "discountOnly") {
            return "عليه خصم";
        }

        const label = Array.from(filterForm.querySelectorAll("label[for]"))
            .find(item => item.htmlFor === input.id);

        return label?.textContent.trim() || input.value;
    }

    function getSelectedItems() {
        const items = [];

        filterForm.querySelectorAll(
            'input[type="checkbox"]:checked, input[type="radio"]:checked'
        ).forEach(function (input) {
            items.push({
                type: "input",
                input,
                label: getFilterLabel(input)
            });
        });

        const min = priceMin?.value.trim();
        const max = priceMax?.value.trim();

        if (min || max) {
            let label = "السعر: ";

            if (min && max) {
                label += `${min} - ${max} ر.س`;
            } else if (min) {
                label += `من ${min} ر.س`;
            } else {
                label += `حتى ${max} ر.س`;
            }

            items.push({
                type: "price",
                label
            });
        }

        return items;
    }

    function renderSelectedFilters() {
        selectedFilters.replaceChildren();

        getSelectedItems().forEach(function (item) {
            const chip = document.createElement("span");
            chip.className = "selected_filter_chip";

            const text = document.createElement("span");
            text.textContent = item.label;

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove_filter";
            removeButton.setAttribute(
                "aria-label",
                `إزالة فلتر ${item.label}`
            );
            removeButton.innerHTML =
                '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';

            removeButton.addEventListener("click", function () {
                if (item.type === "input") {
                    item.input.checked = false;

                    item.input.dispatchEvent(new Event("change", {
                        bubbles: true
                    }));
                } else if (item.type === "price") {
                    if (priceMin) priceMin.value = "";
                    if (priceMax) priceMax.value = "";

                    [priceMin, priceMax].forEach(function (input) {
                        if (!input) return;

                        input.dispatchEvent(new Event("input", {
                            bubbles: true
                        }));
                    });
                }

                renderSelectedFilters();
                filterForm.requestSubmit();
            });

            chip.append(text, removeButton);
            selectedFilters.appendChild(chip);
        });
    }

    filterForm.addEventListener("change", function (event) {
        if (
            event.target.matches(
                'input[type="checkbox"], input[type="radio"]'
            )
        ) {
            renderSelectedFilters();
        }
    });

    [priceMin, priceMax].forEach(function (input) {
        if (!input) return;

        input.addEventListener("input", renderSelectedFilters);
        input.addEventListener("change", renderSelectedFilters);
    });

    filterForm.addEventListener("reset", function () {
        requestAnimationFrame(renderSelectedFilters);
    });

    renderSelectedFilters();
});

/* write_review */
document.addEventListener("DOMContentLoaded", function () {
    const reviewForm = document.getElementById("writeReviewForm");
    const ratingInput = document.getElementById("reviewRating");
    const ratingHint = document.querySelector(".rating_hint");
    const stars = document.querySelectorAll(
        ".write_review_stars .rating_star"
    );
    const starsContainer = document.querySelector(".write_review_stars");
    const modalElement = document.getElementById("writeReviewModal");

    if (
        !reviewForm ||
        !ratingInput ||
        !ratingHint ||
        !starsContainer ||
        !modalElement ||
        !stars.length
    ) {
        return;
    }

    let selectedRating = 0;

    function renderStars(rating, className) {
        stars.forEach(function (star) {
            const starRating = Number(star.dataset.rating);

            star.classList.remove("active", "hovered");

            if (starRating <= rating) {
                star.classList.add(className);
            }
        });
    }

    function updateStars() {
        renderStars(selectedRating, "active");
    }

    stars.forEach(function (star) {
        star.addEventListener("click", function () {
            selectedRating = Number(star.dataset.rating);
            ratingInput.value = selectedRating;

            ratingHint.textContent = `${selectedRating} من 5 نجوم`;
            ratingHint.style.color = "";

            updateStars();
        });

        star.addEventListener("mouseenter", function () {
            renderStars(Number(star.dataset.rating), "hovered");
        });

        star.addEventListener("focus", function () {
            renderStars(Number(star.dataset.rating), "hovered");
        });

        star.addEventListener("blur", updateStars);
    });

    starsContainer.addEventListener("mouseleave", updateStars);

    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!selectedRating) {
            ratingHint.textContent = "من فضلك اختار عدد النجوم أولاً";
            ratingHint.style.color = "#B42318";
            return;
        }

        if (!reviewForm.reportValidity()) return;

        // Connect the review form to the backend API to save the review.
    });

    modalElement.addEventListener("hidden.bs.modal", function () {
        reviewForm.reset();

        selectedRating = 0;
        ratingInput.value = "";
        ratingHint.textContent = "اختار عدد النجوم";
        ratingHint.style.color = "";

        updateStars();
    });
});

/* counter about_stats */
document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".about_stats");

    if (!section || typeof IntersectionObserver === "undefined") return;

    const counters = section.querySelectorAll(".stat_number");
    let started = false;

    function animateCounter(counter) {
        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const value = Math.floor(target * eased);

            counter.textContent = value.toLocaleString("en-US");

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString("en-US");
            }
        }

        requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !started) {
            started = true;

            counters.forEach(animateCounter);
            observer.disconnect();
        }
    }, {
        threshold: 0.3
    });

    observer.observe(section);
});

/* faq accordion */
document.querySelectorAll(".faq_sec").forEach(function (section) {
    const items = section.querySelectorAll(".faq_item");

    items.forEach(function (item) {
        const button = item.querySelector(".faq_question");
        const icon = item.querySelector(".faq_toggle i");

        if (!button || !icon) return;

        button.addEventListener("click", function () {
            const isActive = item.classList.contains("active");

            items.forEach(function (currentItem) {
                currentItem.classList.remove("active");

                const currentButton =
                    currentItem.querySelector(".faq_question");

                const currentIcon =
                    currentItem.querySelector(".faq_toggle i");

                if (currentButton) {
                    currentButton.setAttribute("aria-expanded", "false");
                }

                if (currentIcon) {
                    currentIcon.classList.remove("fa-minus");
                    currentIcon.classList.add("fa-plus");
                }
            });

            if (!isActive) {
                item.classList.add("active");
                button.setAttribute("aria-expanded", "true");

                icon.classList.remove("fa-plus");
                icon.classList.add("fa-minus");
            }
        });
    });
});

/* Auth Page */
document.querySelectorAll(".auth_sec").forEach((section) => {
    async function continueAfterAuth() {
        try { await mergeGuestCart(); }
        catch { window.location.assign("/cart"); return; }
        const next = new URLSearchParams(window.location.search).get("next");
        try {
            const destination = new URL(next || "/profile", window.location.origin);
            if (next?.startsWith("/") && destination.origin === window.location.origin) {
                window.location.assign(destination.pathname + destination.search + destination.hash);
                return;
            }
        } catch {}
        window.location.assign("/profile");
    }
    const registerForm = section.querySelector("#registerPanel");
    const loginForm = section.querySelector("#loginPanel");
    const tabs = section.querySelector(".auth_tabs");
    const forms = section.querySelector(".auth_forms");
    const verifyPanel = section.querySelector("#authVerifyPanel");
    const emailText = section.querySelector("#authVerifyEmail");
    const editButton = section.querySelector("#authEditEmail");
    const otpForm = section.querySelector("#authOtpForm");
    const otpInputs = [...section.querySelectorAll(".auth_otp_inputs input")];
    const countdown = section.querySelector("#authCountdown");
    const resendText = section.querySelector("#authResendText");
    const resendButton = section.querySelector("#authResendButton");
    const errorBox = section.querySelector("#authOtpError");
    const registerErrorBox = section.querySelector("#authRegisterError");
    const loginErrorBox = section.querySelector("#authLoginError");

    if (
        !registerForm ||
        !loginForm ||
        !tabs ||
        !forms ||
        !verifyPanel ||
        !emailText ||
        !editButton ||
        !otpForm ||
        !otpInputs.length ||
        !countdown ||
        !resendText ||
        !resendButton ||
        !errorBox ||
        !registerErrorBox ||
        !loginErrorBox
    ) {
        return;
    }

    let timer = null;
    let registerBusy = false;

    async function sendAuthRequest(url, payload) {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result?.success) {
            const fieldErrors = result?.errors && typeof result.errors === "object"
                ? Object.values(result.errors).flatMap((value) => Array.isArray(value) ? value : [value])
                    .filter((value) => typeof value === "string")
                    .join(" ")
                : "";
            throw new Error(fieldErrors || result?.message || "تعذر إكمال الطلب. حاول مرة أخرى.");
        }
        return result;
    }

    function setRegisterError(message) {
        registerErrorBox.textContent = message || "";
        registerErrorBox.hidden = !message;
    }

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (registerBusy || !loginForm.reportValidity()) return;

        const emailInput = section.querySelector("#loginEmail");
        const passwordInput = section.querySelector("#loginPassword");
        const rememberInput = loginForm.querySelector('input[name="remember"]');
        const submitButton = loginForm.querySelector('button[type="submit"]');
        if (!emailInput || !passwordInput) return;

        registerBusy = true;
        loginErrorBox.hidden = true;
        loginErrorBox.textContent = "";
        if (submitButton) submitButton.disabled = true;
        try {
            await sendAuthRequest("/api/auth/login", {
                email: emailInput.value.trim(),
                password: passwordInput.value,
                remember: Boolean(rememberInput?.checked),
            });
            await continueAfterAuth();
        } catch (error) {
            loginErrorBox.textContent = error instanceof Error ? error.message : "تعذر تسجيل الدخول.";
            loginErrorBox.hidden = false;
        } finally {
            registerBusy = false;
            if (submitButton) submitButton.disabled = false;
        }
    });

    function stopTimer() {
        clearInterval(timer);
        timer = null;
    }

    function startTimer(seconds = 60) {
        stopTimer();

        let remaining = seconds;

        resendButton.hidden = true;
        resendText.hidden = false;
        countdown.hidden = false;

        function render() {
            countdown.textContent =
                `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
        }

        render();

        timer = setInterval(() => {
            remaining--;
            render();

            if (remaining <= 0) {
                stopTimer();
                countdown.hidden = true;
                resendText.hidden = true;
                resendButton.hidden = false;
            }
        }, 1000);
    }

    function showRegister() {
        stopTimer();

        verifyPanel.hidden = true;
        tabs.hidden = false;
        forms.hidden = false;

        loginForm.hidden = true;
        registerForm.hidden = false;

        section.querySelectorAll("[data-auth-tab]").forEach((tab) => {
            const active = tab.dataset.authTab === "register";

            tab.classList.toggle("active", active);

            if (tab.hasAttribute("aria-selected")) {
                tab.setAttribute("aria-selected", String(active));
            }
        });
    }

    function showLogin() {
        stopTimer();

        verifyPanel.hidden = true;
        tabs.hidden = false;
        forms.hidden = false;

        registerForm.hidden = true;
        loginForm.hidden = false;

        section.querySelectorAll("[data-auth-tab]").forEach((tab) => {
            const active = tab.dataset.authTab === "login";

            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", String(active));
        });
    }

    section.querySelectorAll("[data-auth-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
            if (tab.dataset.authTab === "register") {
                showRegister();
            } else {
                showLogin();
            }
        });
    });

    // Register form validation
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (registerBusy) return;

        if (!registerForm.reportValidity()) return;

        const password = section.querySelector("#registerPassword");
        const confirmPassword = section.querySelector("#confirmPassword");
        const emailInput = section.querySelector("#registerEmail");

        if (!password || !confirmPassword || !emailInput) return;

        confirmPassword.setCustomValidity("");

        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity(
                "كلمتا المرور غير متطابقتين."
            );

            confirmPassword.reportValidity();

            confirmPassword.addEventListener(
                "input",
                () => confirmPassword.setCustomValidity(""),
                { once: true }
            );

            return;
        }

        const nameInput = section.querySelector("#registerName");
        const phoneInput = section.querySelector("#registerPhone");
        const submitButton = registerForm.querySelector('button[type="submit"]');
        if (!nameInput || !phoneInput) return;

        registerBusy = true;
        setRegisterError("");
        if (submitButton) submitButton.disabled = true;

        try {
            await sendAuthRequest("/api/auth/register", {
                action: "send",
                name: nameInput.value.trim(),
                phone: phoneInput.value.trim(),
                email: emailInput.value.trim(),
                password: password.value,
                password_confirmation: confirmPassword.value,
            });

            emailText.textContent = emailInput.value.trim();
            tabs.hidden = true;
            forms.hidden = true;
            verifyPanel.hidden = false;
            otpForm.reset();
            errorBox.hidden = true;
            errorBox.textContent = "";
            startTimer();
            otpInputs[0].focus();
        } catch (error) {
            setRegisterError(error instanceof Error ? error.message : "تعذر إرسال رمز التحقق.");
        } finally {
            registerBusy = false;
            if (submitButton) submitButton.disabled = false;
        }
    });

    // OTP inputs
    otpInputs.forEach((input, index) => {
        input.addEventListener("input", () => {
            input.value = input.value.replace(/\D/g, "").slice(-1);

            if (input.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", (event) => {
            if (
                event.key === "Backspace" &&
                !input.value &&
                index > 0
            ) {
                otpInputs[index - 1].focus();
            }
        });

        input.addEventListener("paste", (event) => {
            const value = event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, otpInputs.length);

            if (!value) return;

            event.preventDefault();

            value.split("").forEach((digit, i) => {
                if (otpInputs[i]) {
                    otpInputs[i].value = digit;
                }
            });

            const lastFilledIndex = Math.min(
                value.length,
                otpInputs.length
            ) - 1;

            if (lastFilledIndex >= 0) {
                otpInputs[lastFilledIndex].focus();
            }
        });
    });

    // Edit email
    editButton.addEventListener("click", () => {
        showRegister();

        const emailInput = section.querySelector("#registerEmail");

        if (emailInput) {
            emailInput.focus();
            emailInput.select();
        }
    });

    // Resend OTP
    resendButton.addEventListener("click", async () => {
        const emailInput = section.querySelector("#registerEmail");
        if (!emailInput || registerBusy) return;

        registerBusy = true;
        resendButton.disabled = true;
        errorBox.hidden = true;
        try {
            await sendAuthRequest("/api/auth/register", { action: "resend", email: emailInput.value.trim() });
            errorBox.textContent = "";
            startTimer();
        } catch (error) {
            errorBox.textContent = error instanceof Error ? error.message : "تعذر إعادة إرسال الرمز.";
            errorBox.hidden = false;
        } finally {
            registerBusy = false;
            resendButton.disabled = false;
        }
    });

    // Verify OTP
    otpForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (registerBusy) return;

        const code = otpInputs
            .map((input) => input.value)
            .join("");

        if (!/^\d{4}$/.test(code)) {
            errorBox.textContent =
                "أدخل رمز التأكيد المكوّن من 4 أرقام.";

            errorBox.hidden = false;
            return;
        }

        const emailInput = section.querySelector("#registerEmail");
        const submitButton = otpForm.querySelector('button[type="submit"]');
        if (!emailInput) return;

        registerBusy = true;
        errorBox.hidden = true;
        if (submitButton) submitButton.disabled = true;
        try {
            await sendAuthRequest("/api/auth/register", { action: "verify", email: emailInput.value.trim(), code });
            await continueAfterAuth();
        } catch (error) {
            errorBox.textContent = error instanceof Error ? error.message : "تعذر تأكيد رمز التحقق.";
            errorBox.hidden = false;
        } finally {
            registerBusy = false;
            if (submitButton) submitButton.disabled = false;
        }
    });

    // Password visibility toggles
    section.querySelectorAll("[data-password-toggle]").forEach((button) => {
        button.addEventListener("click", () => {
            const input = section.querySelector(
                `#${button.dataset.passwordToggle}`
            );

            const icon = button.querySelector("i");

            if (!input || !icon) return;

            const visible = input.type === "password";

            input.type = visible ? "text" : "password";

            button.setAttribute("aria-pressed", String(visible));
            button.setAttribute(
                "aria-label",
                visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            );

            icon.classList.toggle("fa-eye", !visible);
            icon.classList.toggle("fa-eye-slash", visible);
        });
    });
});

/* Forget pass page */
document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".forgot_password_sec");

    if (!section) return;

    const emailForm = section.querySelector("#forgotEmailForm");
    const otpForm = section.querySelector("#forgotOtpForm");
    const passwordForm = section.querySelector("#forgotPasswordForm");
    const successPanel = section.querySelector("#forgotSuccess");

    const title = section.querySelector("#forgotTitle");
    const subtitle = section.querySelector("#forgotSubtitle");
    const steps = [...section.querySelectorAll(".forgot_step")];

    const emailInput = section.querySelector("#forgotEmail");
    const emailPreview = section.querySelector("#forgotEmailPreview");
    const editEmailButton = section.querySelector("#forgotEditEmail");

    const otpInputs = [...section.querySelectorAll(".auth_otp_inputs input")];
    const otpError = section.querySelector("#forgotOtpError");
    const emailError = section.querySelector("#forgotEmailError");
    const passwordError = section.querySelector("#forgotPasswordError");

    const countdown = section.querySelector("#forgotCountdown");
    const resendText = section.querySelector("#forgotResendText");
    const resendButton = section.querySelector("#forgotResendButton");

    const newPassword = section.querySelector("#forgotNewPassword");
    const confirmPassword = section.querySelector("#forgotConfirmPassword");

    const panels = [emailForm, otpForm, passwordForm];
    let currentStep = 1;
    let timerId = null;
    let remainingSeconds = 60;

    function showError(element, message) {
        element.textContent = message;
        element.hidden = false;
    }

    function clearError(element) {
        element.textContent = "";
        element.hidden = true;
    }

    function updateSteps(step) {
        steps.forEach((item, index) => {
            const itemStep = index + 1;

            item.classList.toggle("active", itemStep === step);
            item.classList.toggle("completed", itemStep < step);

            const number = item.querySelector(".forgot_step_number");

            if (itemStep < step) {
                number.innerHTML = '<i class="fa-light fa-check"></i>';
            } else {
                number.textContent = itemStep;
            }
        });

        const headings = {
            1: ["نسيت كلمة المرور؟", "استعد الوصول إلى حسابك في 3 خطوات."],
            2: ["أدخل رمز التأكيد", "للتحقق من ملكيتك للحساب."],
            3: ["كلمة مرور جديدة", "اختر كلمة مرور جديدة لحسابك."]
        };

        title.textContent = headings[step][0];
        subtitle.textContent = headings[step][1];
    }

    function showStep(step) {
        currentStep = step;

        panels.forEach((panel, index) => {
            const isActive = index + 1 === step;

            panel.hidden = !isActive;
            panel.classList.toggle("active", isActive);
        });

        successPanel.hidden = true;
        updateSteps(step);
    }

    function stopTimer() {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function startTimer() {
        stopTimer();

        remainingSeconds = 60;
        resendButton.hidden = true;
        resendText.hidden = false;
        countdown.hidden = false;

        updateCountdown();

        timerId = setInterval(() => {
            remainingSeconds -= 1;
            updateCountdown();

            if (remainingSeconds <= 0) {
                stopTimer();
                countdown.hidden = true;
                resendText.hidden = true;
                resendButton.hidden = false;
            }
        }, 1000);
    }

    function updateCountdown() {
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;

        countdown.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function clearOtp() {
        otpInputs.forEach(input => {
            input.value = "";
            input.classList.remove("is_invalid");
        });
    }

    function getOtp() {
        return otpInputs.map(input => input.value).join("");
    }

    function focusFirstOtp() {
        otpInputs[0].focus();
    }

    let isBusy = false;

    async function sendForgotRequest(payload) {
        const response = await fetch("/api/auth/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result?.success) {
            const fieldErrors = result?.errors && typeof result.errors === "object"
                ? Object.values(result.errors).flatMap(value => Array.isArray(value) ? value : [value])
                    .filter(value => typeof value === "string")
                    .join(" ")
                : "";
            throw new Error(fieldErrors || result?.message || "تعذر إكمال الطلب. حاول مرة أخرى.");
        }
        return result;
    }

    function setButtonBusy(form, busy) {
        const button = form.querySelector('button[type="submit"]');
        if (button) button.disabled = busy;
        return button;
    }

    // Step 1: Email
    emailForm.addEventListener("submit", async event => {
        event.preventDefault();
        clearError(emailError);

        if (isBusy || !emailForm.reportValidity()) return;

        isBusy = true;
        setButtonBusy(emailForm, true);
        emailPreview.textContent = emailInput.value.trim();
        try {
            await sendForgotRequest({ action: "send", email: emailInput.value.trim() });
            clearOtp();
            clearError(otpError);
            showStep(2);
            startTimer();
            focusFirstOtp();
        } catch (error) {
            showError(emailError, error instanceof Error ? error.message : "تعذر إرسال رمز الاستعادة.");
        } finally {
            isBusy = false;
            setButtonBusy(emailForm, false);
        }
    });

    // OTP: Auto advance, backspace, numeric input and paste.
    otpInputs.forEach((input, index) => {
        input.addEventListener("input", () => {
            input.value = input.value.replace(/\D/g, "").slice(-1);
            input.classList.remove("is_invalid");
            clearError(otpError);

            if (input.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", event => {
            if (event.key === "Backspace" && !input.value && index > 0) {
                otpInputs[index - 1].focus();
            }

            if (event.key === "ArrowLeft" && index > 0) {
                otpInputs[index - 1].focus();
            }

            if (event.key === "ArrowRight" && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener("paste", event => {
            event.preventDefault();

            const pastedDigits = event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, otpInputs.length);

            if (!pastedDigits) return;

            otpInputs.forEach((otpInput, otpIndex) => {
                otpInput.value = pastedDigits[otpIndex] || "";
                otpInput.classList.remove("is_invalid");
            });

            clearError(otpError);

            const nextEmptyIndex = otpInputs.findIndex(item => !item.value);

            if (nextEmptyIndex === -1) {
                otpInputs[otpInputs.length - 1].focus();
            } else {
                otpInputs[nextEmptyIndex].focus();
            }
        });
    });

    otpForm.addEventListener("submit", async event => {
        event.preventDefault();
        clearError(otpError);

        if (isBusy) return;

        if (getOtp().length !== otpInputs.length) {
            showError(otpError, "أدخل رمز التأكيد المكوّن من 4 أرقام.");

            otpInputs.forEach(input => {
                if (!input.value) input.classList.add("is_invalid");
            });

            return;
        }

        isBusy = true;
        setButtonBusy(otpForm, true);
        try {
            await sendForgotRequest({ action: "verify", email: emailInput.value.trim(), code: getOtp() });
            clearOtp();
            showStep(3);
        } catch (error) {
            showError(otpError, error instanceof Error ? error.message : "تعذر التحقق من الرمز.");
            otpInputs.forEach(input => input.classList.add("is_invalid"));
        } finally {
            isBusy = false;
            setButtonBusy(otpForm, false);
        }
    });

    editEmailButton.addEventListener("click", () => {
        stopTimer();
        showStep(1);
        emailInput.focus();
    });

    resendButton.addEventListener("click", async () => {
        if (isBusy) return;
        isBusy = true;
        resendButton.disabled = true;
        clearError(otpError);
        try {
            await sendForgotRequest({ action: "send", email: emailInput.value.trim() });
            clearOtp();
            startTimer();
            focusFirstOtp();
        } catch (error) {
            showError(otpError, error instanceof Error ? error.message : "تعذر إعادة إرسال الرمز.");
        } finally {
            isBusy = false;
            resendButton.disabled = false;
        }
    });

    // Step 3: Password
    passwordForm.addEventListener("submit", async event => {
        event.preventDefault();
        clearError(passwordError);

        if (isBusy || !passwordForm.reportValidity()) return;

        if (newPassword.value !== confirmPassword.value) {
            showError(passwordError, "كلمتا المرور غير متطابقتين.");
            confirmPassword.focus();
            return;
        }

        isBusy = true;
        setButtonBusy(passwordForm, true);
        try {
            await sendForgotRequest({
                action: "reset",
                email: emailInput.value.trim(),
                password: newPassword.value,
                password_confirmation: confirmPassword.value,
            });
            stopTimer();
            successPanel.hidden = false;
            passwordForm.hidden = true;
        } catch (error) {
            showError(passwordError, error instanceof Error ? error.message : "تعذر تغيير كلمة المرور.");
        } finally {
            isBusy = false;
            setButtonBusy(passwordForm, false);
        }
    });

    // Password visibility
    section.querySelectorAll("[data-password-toggle]").forEach(button => {
        button.addEventListener("click", () => {
            const input = section.querySelector(
                `#${button.dataset.passwordToggle}`
            );

            if (!input) return;

            const showPassword = input.type === "password";

            input.type = showPassword ? "text" : "password";

            button.setAttribute("aria-pressed", String(showPassword));
            button.setAttribute(
                "aria-label",
                showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            );

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-eye", !showPassword);
                icon.classList.toggle("fa-eye-slash", showPassword);
            }
        });
    });

    window.addEventListener("pagehide", stopTimer);
});

/* profile page */
document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".profile_sec");

    if (!section) return;

    const fullName = section.querySelector("#profileFullName");
    const phone = section.querySelector("#profilePhone");
    const email = section.querySelector("#profileEmail");
    const avatar = section.querySelector("#profileAvatar");
    const sidebarName = section.querySelector("#sidebarUserName");
    const sidebarEmail = section.querySelector("#sidebarUserEmail");
    const infoForm = section.querySelector("#profileInfoForm");
    const infoMessage = section.querySelector("#profileInfoMessage");
    const passwordForm = section.querySelector("#profilePasswordForm");
    const passwordMessage = section.querySelector("#profilePasswordMessage");

    function showMessage(element, message, isError = false) {
        element.textContent = message;
        element.hidden = false;
        element.classList.toggle("is_error", isError);
    }

    infoForm?.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!infoForm.reportValidity()) return;
        if (!fullName || !phone || !email || !infoMessage) return;

        const saveButton = infoForm.querySelector('button[type="submit"]');
        const localPhone = phone.value.trim().replace(/\D/g, "");
        const phoneWithCountryCode = localPhone.startsWith("966") ? localPhone : `966${localPhone}`;
        if (saveButton) saveButton.disabled = true;

        try {
            const response = await fetch("/api/profile", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: fullName.value.trim(), phone: phoneWithCountryCode }),
            });
            const result = await response.json().catch(() => null);
            if (!response.ok || !result?.success || !result.data) {
                const fieldErrors = result?.errors && typeof result.errors === "object"
                    ? Object.values(result.errors).flatMap(value => Array.isArray(value) ? value : [value])
                        .filter(value => typeof value === "string")
                        .join(" ")
                    : "";
                throw new Error(fieldErrors || result?.message || "تعذر حفظ بياناتك.");
            }

            const user = result.data;
            fullName.value = user.name;
            phone.value = user.phone_local || String(user.phone || "").replace(/^966/, "");
            sidebarName.textContent = user.name;
            sidebarEmail.textContent = user.email;
            avatar.textContent = user.name.trim().charAt(0) || "م";
            showMessage(infoMessage, result.message || "تم تحديث بياناتك بنجاح.");
        } catch (error) {
            showMessage(infoMessage, error instanceof Error ? error.message : "تعذر حفظ بياناتك.", true);
        } finally {
            if (saveButton) saveButton.disabled = false;
        }
    });

    passwordForm?.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!passwordForm.reportValidity()) return;

        const current = section.querySelector("#currentPassword");
        const next = section.querySelector("#newPassword");
        const confirm = section.querySelector("#confirmNewPassword");
        if (!current || !next || !confirm) return;

        if (next.value.length < 6) {
            showMessage(
                passwordMessage,
                "كلمة المرور الجديدة يجب أن تكون 6 أحرف أو أرقام على الأقل.",
                true
            );
            next.focus();
            return;
        }

        if (next.value !== confirm.value) {
            showMessage(
                passwordMessage,
                "كلمتا المرور الجديدتان غير متطابقتين.",
                true
            );
            confirm.focus();
            return;
        }

        const saveButton = passwordForm.querySelector('button[type="submit"]');
        if (saveButton) saveButton.disabled = true;

        try {
            const response = await fetch("/api/profile/password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    old_password: current.value,
                    password: next.value,
                    password_confirmation: confirm.value,
                }),
            });
            const result = await response.json().catch(() => null);
            if (!response.ok || !result?.success) {
                const fieldErrors = result?.errors && typeof result.errors === "object"
                    ? Object.values(result.errors).flatMap(value => Array.isArray(value) ? value : [value])
                        .filter(value => typeof value === "string")
                        .join(" ")
                    : "";
                throw new Error(fieldErrors || result?.message || "تعذر تغيير كلمة المرور.");
            }

            passwordForm.reset();
            showMessage(passwordMessage, result.message || "تم تغيير كلمة المرور بنجاح.");
        } catch (error) {
            showMessage(passwordMessage, error instanceof Error ? error.message : "تعذر تغيير كلمة المرور.", true);
        } finally {
            if (saveButton) saveButton.disabled = false;
        }
    });

    section.querySelectorAll("[data-profile-nav]").forEach((link) => {
        link.addEventListener("click", () => {
            section.querySelectorAll("[data-profile-nav]").forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // Password visibility: keep the input, button state, and icon in sync.
    const setPasswordVisibility = (button, visible) => {
        const input = section.querySelector(`#${button.dataset.passwordToggle}`);
        if (!input) return;

        input.type = visible ? "text" : "password";
        button.setAttribute("aria-pressed", String(visible));
        button.setAttribute(
            "aria-label",
            visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
        );

        const icon = button.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-eye", "fa-eye-slash");
            icon.classList.add(visible ? "fa-eye-slash" : "fa-eye");
        }
    };

    // Prevent the eye button from stealing focus from the password field.
    passwordForm?.addEventListener("mousedown", (event) => {
        if (event.target.closest("[data-password-toggle]")) event.preventDefault();
    });

    passwordForm?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-password-toggle]");
        if (!button || !passwordForm.contains(button)) return;

        setPasswordVisibility(button, button.getAttribute("aria-pressed") !== "true");
    });

    // Successful password changes reset the inputs; reset their visibility too.
    passwordForm?.addEventListener("reset", () => {
        passwordForm.querySelectorAll("[data-password-toggle]").forEach((button) => {
            setPasswordVisibility(button, false);
        });
    });
});

/* Profile Email Change Modal */
(() => {
    "use strict";

    function initProfileEmailModal() {
        const modal = document.getElementById("changeEmailModal");
        const openButton = document.getElementById("changeEmailBtn");

        if (!modal || !openButton || modal.dataset.initialized === "true") {
            return;
        }

        modal.dataset.initialized = "true";

        const emailInput = document.getElementById("profileEmail");

        const emailForm = document.getElementById("changeEmailForm");
        const otpForm = document.getElementById("changeEmailOtpForm");
        const successPanel = document.getElementById("changeEmailSuccess");

        const newEmailInput = document.getElementById("newEmail");
        const newEmailPreview = document.getElementById("newEmailPreview");

        const emailError = document.getElementById("newEmailError");
        const otpError = document.getElementById("emailOtpError");

        const otpInputs = [...modal.querySelectorAll(".profile_email_otp input")];

        const resendText = document.getElementById("emailResendText");
        const countdownElement = document.getElementById("emailResendCountdown");
        const resendButton = document.getElementById("emailResendButton");

        const editButton = document.getElementById("editNewEmail");
        const successCloseButton = document.getElementById("closeEmailSuccess");

        if (!emailInput || !emailForm || !otpForm || otpInputs.length !== 4) {
            return;
        }

        let pendingEmail = "";
        let countdown = 60;
        let countdownTimer = null;
        let previousFocus = null;
        let smoother = null;
        let busy = false;
        let changed = false;

        async function requestEmail(action, email, code) {
            if (busy) return null;
            busy = true;
            modal.querySelectorAll("button, input").forEach(element => { element.disabled = true; });
            try {
                const response = await fetch("/api/profile/email", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ action, email, ...(code ? { code } : {}) }),
                });
                const result = await response.json().catch(() => null);
                if (response.status === 401) throw new Error("انتهت جلسة الدخول. سجّل الدخول مجددًا.");
                if (!response.ok || !result?.success) {
                    const errors = result?.errors && typeof result.errors === "object"
                        ? Object.values(result.errors).flat().filter(value => typeof value === "string").join(" ") : "";
                    throw new Error(errors || result?.message || "تعذر إكمال تغيير البريد الإلكتروني.");
                }
                return result;
            } finally {
                busy = false;
                modal.querySelectorAll("button, input").forEach(element => { element.disabled = false; });
            }
        }

        function showError(element, message) {
            element.textContent = message;
            element.hidden = false;
        }

        function clearError(element) {
            element.textContent = "";
            element.hidden = true;
        }

        function clearOtp() {
            otpInputs.forEach(input => {
                input.value = "";
                input.classList.remove("is_invalid");
            });

            clearError(otpError);
        }

        function stopCountdown() {
            if (countdownTimer !== null) {
                clearInterval(countdownTimer);
                countdownTimer = null;
            }
        }

        function updateCountdown() {
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;

            countdownElement.textContent =
                `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
        }

        function startCountdown() {
            stopCountdown();

            countdown = 60;
            resendText.hidden = false;
            countdownElement.hidden = false;
            resendButton.hidden = true;

            updateCountdown();

            countdownTimer = setInterval(() => {
                countdown -= 1;
                updateCountdown();

                if (countdown <= 0) {
                    stopCountdown();
                    resendText.hidden = true;
                    countdownElement.hidden = true;
                    resendButton.hidden = false;
                }
            }, 1000);
        }

        function openModal() {
            previousFocus = document.activeElement;
            changed = false;

            emailForm.hidden = false;
            otpForm.hidden = true;
            successPanel.hidden = true;

            newEmailInput.value = "";
            clearError(emailError);
            clearError(otpError);
            clearOtp();

            modal.hidden = false;
            document.body.classList.add("email-modal-open");

            smoother = window.ScrollSmoother?.get() || null;

            if (smoother) {
                smoother.paused(true);
            }

            newEmailInput.focus();
        }

        function closeModal() {
            if (busy) return;
            modal.hidden = true;
            document.body.classList.remove("email-modal-open");
            stopCountdown();

            if (smoother) {
                smoother.paused(false);
                window.ScrollTrigger?.refresh();
                smoother = null;
            }

            if (previousFocus && typeof previousFocus.focus === "function") {
                previousFocus.focus();
            } else {
                openButton.focus();
            }
            if (changed) window.location.reload();
        }

        function showOtpStep() {
            newEmailPreview.textContent = pendingEmail;

            emailForm.hidden = true;
            otpForm.hidden = false;
            successPanel.hidden = true;

            clearOtp();
            startCountdown();
            otpInputs[0].focus();
        }

        function getOtp() {
            return otpInputs.map(input => input.value).join("");
        }

        openButton.addEventListener("click", openModal);

        modal.querySelectorAll("[data-close-email-modal]").forEach(button => {
            button.addEventListener("click", closeModal);
        });

        successCloseButton?.addEventListener("click", closeModal);

        document.addEventListener("keydown", event => {
            if (modal.hidden) return;

            if (event.key === "Escape") {
                closeModal();
            }

            if (event.key === "Tab") {
                const focusable = [
                    ...modal.querySelectorAll(
                        'button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), [href], [tabindex]:not([tabindex="-1"])'
                    )
                ].filter(element => element.offsetParent !== null);

                if (!focusable.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        // Step 1: Send the verification code to the new email.
        emailForm.addEventListener("submit", async event => {
            event.preventDefault();
            if (busy) return;
            clearError(emailError);

            if (!emailForm.reportValidity()) return;

            pendingEmail = newEmailInput.value.trim();

            if (pendingEmail.toLowerCase() === emailInput.value.trim().toLowerCase()) {
                showError(emailError, "أدخل بريدًا إلكترونيًا مختلفًا عن البريد الحالي.");
                newEmailInput.focus();
                return;
            }

            try {
                await requestEmail("send", pendingEmail);
                showOtpStep();
            } catch (error) {
                showError(emailError, error instanceof Error ? error.message : "تعذر إرسال الرمز.");
            }
        });

        // Return to email entry
        editButton?.addEventListener("click", () => {
            if (busy) return;
            stopCountdown();

            otpForm.hidden = true;
            emailForm.hidden = false;

            clearError(emailError);
            clearError(otpError);
            clearOtp();

            newEmailInput.value = pendingEmail;
            newEmailInput.focus();
            newEmailInput.select();
        });

        // OTP auto-advance, backspace, numeric input and paste
        otpInputs.forEach((input, index) => {
            input.addEventListener("input", () => {
                input.value = input.value.replace(/\D/g, "").slice(-1);

                input.classList.remove("is_invalid");
                clearError(otpError);

                if (input.value && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });

            input.addEventListener("keydown", event => {
                if (event.key === "Backspace" && !input.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });

            input.addEventListener("paste", event => {
                event.preventDefault();

                const digits = event.clipboardData
                    .getData("text")
                    .replace(/\D/g, "")
                    .slice(0, otpInputs.length);

                if (!digits) return;

                otpInputs.forEach((otpInput, otpIndex) => {
                    otpInput.value = digits[otpIndex] || "";
                    otpInput.classList.remove("is_invalid");
                });

                clearError(otpError);

                const nextEmpty = otpInputs.find(input => !input.value);

                (nextEmpty || otpInputs[otpInputs.length - 1]).focus();
            });
        });

        // Step 2: Verify the code and update the account.
        otpForm.addEventListener("submit", async event => {
            event.preventDefault();
            if (busy) return;
            clearError(otpError);

            const otp = getOtp();

            if (otp.length !== 4) {
                showError(otpError, "أدخل رمز التأكيد المكوّن من 4 أرقام.");

                otpInputs.forEach(input => {
                    if (!input.value) input.classList.add("is_invalid");
                });

                otpInputs.find(input => !input.value)?.focus();
                return;
            }

            try {
                const result = await requestEmail("verify", pendingEmail, otp);
                changed = true;
                emailInput.value = result.data?.email || pendingEmail;
                const sidebarEmail = document.getElementById("sidebarUserEmail");
                if (sidebarEmail) sidebarEmail.textContent = emailInput.value;
                stopCountdown();
                otpForm.hidden = true;
                successPanel.hidden = false;
                successCloseButton?.focus();
            } catch (error) {
                showError(otpError, error instanceof Error ? error.message : "تعذر التحقق من الرمز.");
                otpInputs[0].focus();
            }
        });

        resendButton.addEventListener("click", async () => {
            if (busy) return;
            clearError(otpError);
            try {
                await requestEmail("send", pendingEmail);
                clearOtp();
                startCountdown();
                otpInputs[0].focus();
            } catch (error) {
                showError(otpError, error instanceof Error ? error.message : "تعذر إعادة إرسال الرمز.");
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProfileEmailModal, {
            once: true
        });
    } else {
        initProfileEmailModal();
    }
})();

/* Profile cancelOrder Modal */
document.addEventListener("DOMContentLoaded", function () {
    const cancelOrderForm = document.getElementById("cancelOrderForm");

    if (!cancelOrderForm) return;

    const reasonInputs = cancelOrderForm.querySelectorAll(
        'input[name="cancel_reason"]'
    );

    const cancelOrderNote = cancelOrderForm.querySelector(
        ".cancel_order_note"
    );

    if (!cancelOrderNote) return;

    function toggleCancelNote() {
        const selectedReason = cancelOrderForm.querySelector(
            'input[name="cancel_reason"]:checked'
        );

        const showNote = selectedReason?.value === "other";

        cancelOrderNote.style.display = showNote ? "" : "none";

        if (!showNote) {
            cancelOrderNote.value = "";
        }
    }

    // Set the correct initial state.
    toggleCancelNote();

    reasonInputs.forEach(function (input) {
        input.addEventListener("change", toggleCancelNote);
    });

    cancelOrderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!cancelOrderForm.reportValidity()) return;

        // Connect the cancellation action to the backend when available.
    });
});

/* Profile Addresses - API */
document.addEventListener("DOMContentLoaded", function () {
    const content = document.querySelector(".profile_addresses_content");
    const form = document.querySelector("#addAddressForm");
    if (!content || !form) return;

    const modalTitle = document.querySelector("#addAddressModalLabel");
    const formMessage = document.querySelector("#addressFormMessage");
    const saveButton = form.querySelector('button[type="submit"]') || document.querySelector('[form="addAddressForm"]');
    const citySelect = form.querySelector("#addressCity");
    const areaSelect = form.querySelector("#addressDistrict");
    const nameInput = form.querySelector("#addressName");
    const addressInput = form.querySelector("#addressDetails");
    const samePhoneInput = form.querySelector("#sameAccountPhone");
    const recipientPhoneInput = form.querySelector("#addressRecipientPhone");
    const defaultInput = form.querySelector("#setAddressDefault");
    const idInput = form.querySelector("#addressId");

    function showFormMessage(message, isError = false) {
        if (!formMessage) return;
        formMessage.textContent = message;
        formMessage.hidden = false;
        formMessage.classList.toggle("is_error", isError);
    }

    function readError(result, fallback) {
        const errors = result?.errors && typeof result.errors === "object"
            ? Object.values(result.errors).flatMap(value => Array.isArray(value) ? value : [value]).filter(value => typeof value === "string").join(" ")
            : "";
        return errors || result?.message || fallback;
    }

    async function loadAreas(cityId, selectedAreaId = "") {
        if (!areaSelect) return;
        areaSelect.replaceChildren(new Option("جارٍ تحميل الأحياء...", ""));
        areaSelect.disabled = true;
        try {
            const response = await fetch(`/api/profile/areas?city_id=${encodeURIComponent(cityId)}`);
            const result = await response.json().catch(() => null);
            if (!response.ok || !result?.success || !Array.isArray(result.data)) {
                throw new Error(result?.message || "تعذر تحميل الأحياء.");
            }
            areaSelect.replaceChildren(new Option("اختر الحي", ""));
            result.data.forEach(area => areaSelect.add(new Option(area.title, String(area.id))));
            areaSelect.value = String(selectedAreaId || "");
            areaSelect.disabled = result.data.length === 0;
        } catch (error) {
            areaSelect.replaceChildren(new Option("تعذر تحميل الأحياء", ""));
            showFormMessage(error instanceof Error ? error.message : "تعذر تحميل الأحياء.", true);
        }
    }

    citySelect?.addEventListener("change", () => {
        if (citySelect.value) loadAreas(citySelect.value);
    });

    form.querySelectorAll("[data-address-name]").forEach(option => {
        option.addEventListener("click", () => {
            if (!nameInput) return;
            nameInput.value = option.dataset.addressName || "";
            form.querySelectorAll("[data-address-name]").forEach(item => item.classList.toggle("active", item === option));
        });
    });

    content.addEventListener("click", async event => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const button = target.closest("[data-address-action]");
        if (!button) return;

        const action = button.dataset.addressAction;
        const card = button.closest("[data-address-card]");
        if (action === "add") {
            form.reset();
            idInput.value = "";
            samePhoneInput.dispatchEvent(new Event("change", { bubbles: true }));
            form.querySelectorAll("[data-address-name]").forEach(item => item.classList.remove("active"));
            if (modalTitle) modalTitle.textContent = "إضافة عنوان جديد";
            if (formMessage) formMessage.hidden = true;
            if (areaSelect) {
                areaSelect.replaceChildren(new Option("اختر الحي", ""));
                areaSelect.disabled = true;
            }
            return;
        }
        if (!card) return;
        const addressId = card.dataset.addressId;
        if (!addressId) return;

        if (action === "edit") {
            idInput.value = addressId;
            nameInput.value = card.dataset.addressLabel || "";
            citySelect.value = card.dataset.addressCityId || "";
            addressInput.value = card.dataset.addressText || "";
            samePhoneInput.checked = card.dataset.addressUseAccountPhone !== "false";
            recipientPhoneInput.value = card.dataset.addressRecipientPhone || "";
            samePhoneInput.dispatchEvent(new Event("change", { bubbles: true }));
            defaultInput.checked = card.dataset.addressIsDefault === "true";
            form.querySelectorAll("[data-address-name]").forEach(item => item.classList.toggle("active", item.dataset.addressName === nameInput.value));
            if (modalTitle) modalTitle.textContent = "تعديل العنوان";
            if (formMessage) formMessage.hidden = true;
            if (citySelect.value) await loadAreas(citySelect.value, card.dataset.addressAreaId);
            return;
        }

        if (action === "set-default") {
            button.disabled = true;
            try {
                const response = await fetch(`/api/profile/addresses/${addressId}/default`, { method: "POST" });
                const result = await response.json().catch(() => null);
                if (!response.ok || !result?.success) throw new Error(readError(result, "تعذر تعيين العنوان الافتراضي."));
                window.location.reload();
            } catch (error) {
                button.disabled = false;
                showFormMessage(error instanceof Error ? error.message : "تعذر تعيين العنوان الافتراضي.", true);
            }
            return;
        }

        if (action === "delete") {
            if (!window.confirm("هل تريد حذف هذا العنوان؟")) return;
            button.disabled = true;
            try {
                const response = await fetch(`/api/profile/addresses/${addressId}`, { method: "DELETE" });
                const result = await response.json().catch(() => null);
                if (!response.ok || !result?.success) throw new Error(readError(result, "تعذر حذف العنوان."));
                window.location.reload();
            } catch (error) {
                button.disabled = false;
                showFormMessage(error instanceof Error ? error.message : "تعذر حذف العنوان.", true);
            }
        }
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const cityId = Number(citySelect.value);
        const areaId = Number(areaSelect.value);
        const useAccountPhone = samePhoneInput.checked;
        const rawPhone = recipientPhoneInput.value.replace(/\D/g, "");
        const recipientPhone = rawPhone.startsWith("966") ? rawPhone : rawPhone.startsWith("0") ? `966${rawPhone.slice(1)}` : `966${rawPhone}`;
        const payload = {
            label: nameInput.value.trim(),
            city_id: cityId,
            area_id: areaId,
            address: addressInput.value.trim(),
            use_account_phone: useAccountPhone,
            ...(useAccountPhone ? {} : { recipient_phone: recipientPhone }),
            is_default: defaultInput.checked,
        };
        const addressId = idInput.value;
        saveButton.disabled = true;
        if (formMessage) formMessage.hidden = true;

        try {
            const response = await fetch(addressId ? `/api/profile/addresses/${addressId}` : "/api/profile/addresses", {
                method: addressId ? "PATCH" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const result = await response.json().catch(() => null);
            if (!response.ok || !result?.success) throw new Error(readError(result, "تعذر حفظ العنوان."));
            window.location.reload();
        } catch (error) {
            showFormMessage(error instanceof Error ? error.message : "تعذر حفظ العنوان.", true);
        } finally {
            saveButton.disabled = false;
        }
    });
});

/*  Profile Addresses - Recipient Phone Toggle */
document.addEventListener("DOMContentLoaded", function () {
    const samePhoneInput = document.querySelector("#sameAccountPhone");
    const recipientPhoneField = document.querySelector(
        ".address_recipient_phone_field"
    );
    const recipientPhoneInput = document.querySelector("#addressRecipientPhone");

    if (!samePhoneInput || !recipientPhoneField || !recipientPhoneInput) return;

    function toggleRecipientPhone() {
        recipientPhoneField.hidden = samePhoneInput.checked;

        if (samePhoneInput.checked) {
            recipientPhoneInput.value = "";
        }
    }

    samePhoneInput.addEventListener("change", toggleRecipientPhone);

    toggleRecipientPhone();
});

/* Product Cards - Favorite Toggle */
document.querySelectorAll(".prod_card .fav_butn:not([data-wishlist-toggle])").forEach((button) => {
    button.addEventListener("click", function (event) {
        event.preventDefault();
        this.classList.toggle("active");
    });
});

/* Profile Notifications */
document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".notifications_content:not([data-react-notifications])");

    if (!section) return;

    const list = section.querySelector(".notifications_list");
    const items = [...section.querySelectorAll(".notification_item")];
    const filters = [...section.querySelectorAll("[data-notification-filter]")];
    const markAllButton = section.querySelector(
        '[data-notifications-action="mark-all-read"]'
    );
    const loadMoreButton = section.querySelector(
        '[data-notifications-action="load-more"]'
    );
    const emptyState = section.querySelector(".notifications_empty");
    const loadMoreWrap = section.querySelector(".notifications_load_more_wrap");

    let currentFilter = "all";
    let visibleLimit = 6;

    function isUnread(item) {
        return item.dataset.notificationRead === "false";
    }

    function updateItemReadState(item, read) {
        item.dataset.notificationRead = String(read);
        item.classList.toggle("unread", !read);

        const dot = item.querySelector(".notification_unread_dot");

        if (!read && !dot) {
            const newDot = document.createElement("span");
            newDot.className = "notification_unread_dot";
            newDot.setAttribute("aria-label", "غير مقروء");
            item.prepend(newDot);
        } else if (read && dot) {
            dot.remove();
        }
    }

    function updateCounts() {
        const unreadCount = items.filter(isUnread).length;

        filters.forEach(function (filter) {
            const count = filter.querySelector(".notifications_filter_count");

            if (!count) return;

            const filterType = filter.dataset.notificationFilter;
            const total = filterType === "unread"
                ? unreadCount
                : items.length;

            count.textContent = total;
        });

        markAllButton.disabled = unreadCount === 0;
    }

    function renderNotifications() {
        let matchingItems = items.filter(function (item) {
            return currentFilter === "all" ||
                (currentFilter === "unread" && isUnread(item));
        });

        items.forEach(function (item) {
            item.hidden = true;
        });

        matchingItems.forEach(function (item, index) {
            item.hidden = index >= visibleLimit;
        });

        emptyState.hidden = matchingItems.length > 0;

        loadMoreWrap.hidden = matchingItems.length <= visibleLimit;

        updateCounts();
    }

    filters.forEach(function (filter) {
        filter.addEventListener("click", function () {
            currentFilter = filter.dataset.notificationFilter;
            visibleLimit = 6;

            filters.forEach(function (button) {
                const active = button === filter;

                button.classList.toggle("active", active);
                button.setAttribute("aria-pressed", String(active));
            });

            renderNotifications();
        });
    });

    markAllButton.addEventListener("click", function () {
        items.forEach(function (item) {
            updateItemReadState(item, true);
        });

        renderNotifications();

        // Connect this action to the backend's mark-all-read endpoint.
    });

    loadMoreButton.addEventListener("click", function () {
        visibleLimit += 6;
        renderNotifications();
    });

    list.addEventListener("click", function (event) {
        const link = event.target.closest("[data-notification-action]");

        if (!link) return;

        const item = link.closest(".notification_item");

        if (!item) return;

        if (isUnread(item)) {
            updateItemReadState(item, true);
            updateCounts();

            // Persist this notification's read status through the backend.
        }

        // The link continues to its configured destination.
    });

    renderNotifications();
});

/* Product detail - add selected package to cart */
document.addEventListener("DOMContentLoaded", function () {
    const product = document.querySelector(".prod_det_pg");
    if (!product) return;

    const addButton = product.querySelector("[data-add-to-cart]");
    const message = product.querySelector("#productCartMessage");
    const packageInputs = [...product.querySelectorAll("[data-product-package]")];
    const price = product.querySelector("[data-product-current-price]");
    const oldPrice = product.querySelector("[data-product-old-price]");
    const discount = product.querySelector("[data-product-discount]");

    function formatPrice(value) {
        return Number(value).toLocaleString("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    product.addEventListener("change", event => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement) || !input.matches("[data-product-package]")) return;
        if (addButton) addButton.dataset.packageId = input.dataset.packageId || "";
        if (price) price.textContent = formatPrice(input.dataset.price);
        const oldValue = input.dataset.oldPrice;
        if (oldPrice) {
            oldPrice.hidden = !oldValue;
            oldPrice.textContent = oldValue ? `${formatPrice(oldValue)} ر.س` : "";
        }
        const discountValue = input.dataset.discount;
        if (discount) {
            discount.hidden = !discountValue || Number(discountValue) <= 0;
            discount.textContent = discountValue ? `خصم ${discountValue}%` : "";
        }
    });

    addButton?.addEventListener("click", async () => {
        if (addButton.disabled) return;
        addButton.disabled = true;
        if (message) message.hidden = true;
        try {
            const response = await fetch("/api/cart/items", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    product_id: Number(addButton.dataset.productId),
                    package_id: Number(addButton.dataset.packageId),
                    qty: 1,
                }),
            });
            const result = await response.json().catch(() => null);
            if (response.status === 401) {
                window.location.assign(`/auth?next=${encodeURIComponent(window.location.pathname)}`);
                return;
            }
            if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر إضافة المنتج إلى السلة.");
            if (message) {
                message.textContent = result.message || "تمت إضافة المنتج إلى السلة.";
                message.hidden = false;
            }
            window.location.assign("/cart");
        } catch (error) {
            if (message) {
                message.textContent = error instanceof Error ? error.message : "تعذر إضافة المنتج إلى السلة.";
                message.hidden = false;
                message.classList.add("is_error");
            }
            addButton.disabled = false;
        }
    });
});

/* Cart Page - API */
document.addEventListener("DOMContentLoaded", function () {
    const cart = document.querySelector(".cart_content");
    if (!cart) return;

    const itemsList = cart.querySelector(".cart_items_list");
    const couponForm = cart.querySelector("#cartCouponForm");
    const couponInput = cart.querySelector("#checkoutCoupon");
    const couponMessage = cart.querySelector(".checkout_coupon_message");
    const apiMessage = cart.querySelector("#cartApiMessage");
    const checkoutButton = cart.querySelector("[data-cart-checkout]");
    let busy = false;

    const formatPrice = value => `${Number(value || 0).toFixed(2)} ر.س`;
    const currentCoupon = () => {
        try { return sessionStorage.getItem("alwaad_cart_coupon") || ""; }
        catch { return ""; }
    };

    function showMessage(element, message, isError = true) {
        if (!element) return;
        element.textContent = message;
        element.hidden = false;
        element.style.color = isError ? "#B63B27" : "#1D3328";
    }

    function hideMessage(element) {
        if (element) element.hidden = true;
    }

    function updateSummary(data) {
        if (!data?.totals) return;
        const totals = data.totals;
        const count = cart.querySelector("[data-cart-count]");
        const units = cart.querySelector("[data-cart-units]");
        const subtotal = cart.querySelector("[data-cart-subtotal]");
        const discount = cart.querySelector("[data-cart-discount]");
        const total = cart.querySelector("[data-cart-total]");
        const shipping = cart.querySelector("[data-checkout-summary-shipping]");
        const minOrderMessage = cart.querySelector("#cartMinOrderMessage");
        if (count) count.textContent = `(${totals.units_count} منتجات)`;
        if (units) units.textContent = `(${totals.units_count} منتجات)`;
        if (subtotal) subtotal.textContent = formatPrice(totals.subtotal);
        if (discount) discount.textContent = formatPrice(totals.discount);
        if (total) total.textContent = Number(totals.total || 0).toFixed(2);
        if (shipping) shipping.textContent = totals.is_free_delivery ? "مجاني" : formatPrice(totals.delivery_fee);

        const freeDelivery = data.free_delivery;
        if (freeDelivery?.enabled) {
            const remaining = Number(freeDelivery.remaining || 0);
            const threshold = Number(freeDelivery.threshold || 0);
            const progress = threshold ? Math.min(100, ((threshold - remaining) / threshold) * 100) : 100;
            const message = cart.querySelector("[data-shipping-message]");
            const remainingEl = cart.querySelector("[data-shipping-remaining]");
            const suffix = cart.querySelector("[data-shipping-suffix]");
            const track = cart.querySelector(".cart_progress_track");
            const bar = cart.querySelector(".cart_progress_bar");
            if (message) message.textContent = remaining > 0 ? "باقي" : "";
            if (remainingEl) remainingEl.textContent = remaining > 0 ? formatPrice(remaining) : "مبروك! الشحن مجاني";
            if (suffix) suffix.textContent = remaining > 0 ? "على الشحن المجاني" : "";
            if (track) track.setAttribute("aria-valuenow", String(Math.round(progress)));
            if (bar) bar.style.width = `${progress}%`;
        }

        if (Array.isArray(data.items)) {
            data.items.forEach(apiItem => {
                const row = [...itemsList.querySelectorAll(".cart_item")].find(item =>
                    item.dataset.productId === String(apiItem.product_id) && item.dataset.packageId === String(apiItem.package_id)
                );
                const lineTotal = row?.querySelector("[data-item-total]");
                if (lineTotal) lineTotal.textContent = Number(apiItem.line_total || 0).toFixed(2);
            });
        }

        const minOrder = data.min_order;
        const canCheckout = Array.isArray(data.items) && data.items.length > 0 && (minOrder?.is_met ?? true) && data.items.every(item => item.is_available !== false);
        if (minOrderMessage) {
            minOrderMessage.hidden = !minOrder || minOrder.is_met;
            if (minOrder) minOrderMessage.textContent = `الحد الأدنى للطلب ${Number(minOrder.amount || 0).toFixed(2)} ر.س.`;
        }
        if (checkoutButton) {
            checkoutButton.classList.toggle("disabled", !canCheckout);
            checkoutButton.setAttribute("aria-disabled", String(!canCheckout));
        }
    }

    checkoutButton?.addEventListener("click", event => {
        if (checkoutButton.getAttribute("aria-disabled") !== "true") return;
        event.preventDefault();
        showMessage(apiMessage, "تأكدي من توفر المنتجات وإكمال الحد الأدنى للطلب أولًا.");
    });

    async function requestJson(url, options) {
        const response = await fetch(url, options);
        const result = await response.json().catch(() => null);
        if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر تحديث السلة.");
        return result;
    }

    async function updateQuantity(row, qty, button) {
        const cartId = row.dataset.cartItemId;
        if (!cartId || busy) return;
        busy = true;
        if (button) button.disabled = true;
        hideMessage(apiMessage);
        const input = row.querySelector("[data-quantity-input]");
        const previous = Number(input?.value || 1);
        if (input) input.value = qty;
        try {
            const result = await requestJson(`/api/cart/items/${cartId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ qty, coupon_code: currentCoupon() || null }),
            });
            updateSummary(result.data);
            window.location.reload();
        } catch (error) {
            if (input) input.value = previous;
            showMessage(apiMessage, error instanceof Error ? error.message : "تعذر تحديث كمية المنتج.");
        } finally {
            busy = false;
            if (button) button.disabled = false;
        }
    }

    cart.addEventListener("click", async event => {
        const target = event.target;
        if (!(target instanceof Element) || busy) return;
        const quantityButton = target.closest("[data-quantity]");
        if (quantityButton) {
            const row = quantityButton.closest(".cart_item");
            const input = row?.querySelector("[data-quantity-input]");
            if (!row || !input) return;
            const current = Math.max(1, Number.parseInt(input.value, 10) || 1);
            const next = quantityButton.dataset.quantity === "plus" ? current + 1 : current - 1;
            if (next >= 1 && next <= 99) await updateQuantity(row, next, quantityButton);
            return;
        }

        const actionButton = target.closest("[data-cart-action]");
        if (!actionButton) return;
        const action = actionButton.dataset.cartAction;
        busy = true;
        actionButton.disabled = true;
        hideMessage(apiMessage);
        try {
            if (action === "clear") {
                await requestJson("/api/cart", { method: "DELETE" });
            } else if (action === "remove") {
                const row = actionButton.closest(".cart_item");
                const cartId = row?.dataset.cartItemId;
                if (!cartId) throw new Error("تعذر تحديد المنتج في السلة.");
                await requestJson(`/api/cart/items/${cartId}`, { method: "DELETE" });
            } else return;
            if (action === "clear") {
                try { sessionStorage.removeItem("alwaad_cart_coupon"); } catch {}
            }
            window.location.reload();
        } catch (error) {
            showMessage(apiMessage, error instanceof Error ? error.message : "تعذر تنفيذ العملية.");
            actionButton.disabled = false;
        } finally {
            busy = false;
        }
    });

    cart.addEventListener("change", event => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || !target.matches("[data-quantity-input]")) return;
        const row = target.closest(".cart_item");
        const qty = Math.max(1, Math.min(99, Number.parseInt(target.value, 10) || 1));
        if (row) updateQuantity(row, qty);
    });

    async function applyCoupon(code) {
        const items = [...itemsList.querySelectorAll(".cart_item")].map(item => ({
            product_id: Number(item.dataset.productId),
            package_id: Number(item.dataset.packageId),
            qty: Math.max(1, Number.parseInt(item.querySelector("[data-quantity-input]")?.value, 10) || 1),
        }));
        if (!items.length) throw new Error("أضيفي منتجًا إلى السلة أولًا.");
        const result = await requestJson("/api/cart/quote", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items, coupon_code: code || null }),
        });
        if (result.data?.coupon_error) throw new Error(result.data.coupon_error);
        const couponApplied = Boolean(result.data?.coupon?.code);
        if (code && !couponApplied) throw new Error("لم يتم تطبيق كود الخصم على السلة.");
        updateSummary(result.data);
        try {
            if (code) sessionStorage.setItem("alwaad_cart_coupon", code);
            else sessionStorage.removeItem("alwaad_cart_coupon");
        } catch {}
        if (checkoutButton) checkoutButton.href = code ? `/checkout?coupon=${encodeURIComponent(code)}` : "/checkout";
        showMessage(couponMessage, code ? "تم تطبيق كود الخصم." : "تم حذف كود الخصم.", false);
    }

    couponForm?.addEventListener("submit", async event => {
        event.preventDefault();
        if (busy) return;
        const code = couponInput.value.trim();
        const button = couponForm.querySelector('button[type="submit"]');
        if (button) button.disabled = true;
        hideMessage(couponMessage);
        try {
            await applyCoupon(code);
        } catch (error) {
            try { sessionStorage.removeItem("alwaad_cart_coupon"); } catch {}
            showMessage(couponMessage, error instanceof Error ? error.message : "تعذر تطبيق كود الخصم.");
        } finally {
            if (button) button.disabled = false;
        }
    });

    const storedCoupon = currentCoupon();
    if (storedCoupon && couponInput) {
        couponInput.value = storedCoupon;
        applyCoupon(storedCoupon).catch(error => {
            try { sessionStorage.removeItem("alwaad_cart_coupon"); } catch {}
            showMessage(couponMessage, error instanceof Error ? error.message : "تعذر التحقق من كود الخصم.");
        });
    }
});


/* Checkout Page */
document.addEventListener("DOMContentLoaded", function () {
    const checkout = document.querySelector(".checkout_content");

    if (!checkout || checkout.dataset.checkoutManaged === "true") return;

    // Address selection
    const addressOptions = [
        ...checkout.querySelectorAll('input[name="checkout_address"]')
    ];

    const deliveryAddress = checkout.querySelector(
        "[data-checkout-delivery-address]"
    );

    const addressText = {
        home: "الرياض، حي الملقا",
        work: "الرياض، حي النرجس",
        family: "الطائف، حي الشهداء"
    };

    function updateAddress() {
        addressOptions.forEach(function (input) {
            const option = input.closest(".checkout_address_option");
            const isSelected = input.checked;

            option?.classList.toggle("active", isSelected);

            if (isSelected && deliveryAddress) {
                deliveryAddress.textContent =
                    addressText[input.value] || "";
            }
        });
    }

    addressOptions.forEach(function (input) {
        input.addEventListener("change", updateAddress);
    });

    updateAddress();

    // Payment selection
    const paymentOptions = [
        ...checkout.querySelectorAll('input[name="checkout_payment"]')
    ];

    function updatePayment() {
        paymentOptions.forEach(function (input) {
            const option = input.closest(".checkout_payment_option");

            option?.classList.toggle("active", input.checked);
        });
    }

    paymentOptions.forEach(function (input) {
        input.addEventListener("change", updatePayment);
    });

    updatePayment();

    // Coupon placeholder until backend validation is connected
    const couponButton = checkout.querySelector(".checkout_coupon_apply");
    const couponInput = checkout.querySelector("#checkoutCoupon");
    const couponMessage = checkout.querySelector(".checkout_coupon_message");

    if (couponButton && couponInput && couponMessage) {
        couponButton.addEventListener("click", function () {
            couponMessage.hidden = false;
            couponMessage.style.color = "#B63B27";

            couponMessage.textContent = couponInput.value.trim()
                ? "التحقق من كود الخصم يحتاج إلى الاتصال بالنظام."
                : "أدخل كود الخصم أولًا.";
        });
    }

    // Checkout submission placeholder
    const submitButton = checkout.querySelector(
        '[data-checkout-action="submit"]'
    );

    if (submitButton) {
        submitButton.addEventListener("click", function () {
            const selectedAddress = checkout.querySelector(
                'input[name="checkout_address"]:checked'
            );

            const selectedPayment = checkout.querySelector(
                'input[name="checkout_payment"]:checked'
            );

            if (!selectedAddress || !selectedPayment) return;

            // Connect selected address, payment method, order notes,
            // and the cart data to the backend checkout endpoint.
        });
    }
});

/* copy */
document.addEventListener("click", async function (event) {
    const button = event.target.closest("[data-copy-order]");

    if (!button) return;

    const orderNumber = button.dataset.copyOrder;
    const icon = button.querySelector("i");

    try {
        await navigator.clipboard.writeText(`#${orderNumber}`);
    } catch {
        const input = document.createElement("textarea");
        input.value = `#${orderNumber}`;
        input.style.position = "fixed";
        input.style.opacity = "0";

        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
    }

    if (icon) {
        icon.classList.remove("fa-copy");
        icon.classList.add("fa-check");

        setTimeout(function () {
            icon.classList.remove("fa-check");
            icon.classList.add("fa-copy");
        }, 1500);
    }
});

// ===================== end original main.js =====================
  } catch (err) {
    console.error("[site] behaviour init failed", err);
  }

  return function cleanup() {
    listeners.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
    timers.forEach(([k, id]) => (k === "t" ? realWin.clearTimeout(id) : realWin.clearInterval(id)));
    frames.forEach((id) => realWin.cancelAnimationFrame(id));
    ScrollSmoother.get()?.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    try { Fancybox.unbind("[data-fancybox]"); Fancybox.close(); } catch {}
  };
}
