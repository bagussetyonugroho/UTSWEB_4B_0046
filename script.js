// ==========================
// AOS
// ==========================

AOS.init({
    duration: 1000,
    once: true
});

// ==========================
// LOADER
// ==========================

$(window).on("load", function () {

    setTimeout(function () {

        $("#loader").fadeOut(800);

    }, 1000);

});

// ==========================
// LIVE CLOCK
// ==========================

function updateClock() {

    const now = new Date();

    const h = String(
        now.getHours()
    ).padStart(2, "0");

    const m = String(
        now.getMinutes()
    ).padStart(2, "0");

    const s = String(
        now.getSeconds()
    ).padStart(2, "0");

    $("#clock").text(
        `${h}:${m}:${s}`
    );

}

setInterval(updateClock, 1000);

updateClock();

// ==========================
// TYPING EFFECT
// ==========================

const words = [
    "Digital Marketing Expert",
    "Branding Specialist",
    "Influencer Management",
    "Creative Agency"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const target =
        document.getElementById(
            "typing"
        );

    if (!target) return;

    const currentWord =
        words[wordIndex];

    if (!deleting) {

        target.innerHTML =
            currentWord.substring(
                0,
                charIndex++
            );

        if (
            charIndex >
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typingEffect,
                1200
            );

            return;

        }

    } else {

        target.innerHTML =
            currentWord.substring(
                0,
                charIndex--
            );

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >=
                words.length
            ) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(
        typingEffect,
        deleting ? 50 : 100
    );

}

typingEffect();

// ==========================
// DOCUMENT READY
// ==========================

$(document).ready(function () {

    // ==========================
    // DARK MODE
    // ==========================

    if (
        localStorage.getItem(
            "darkMode"
        ) === "enabled"
    ) {

        $("body").addClass(
            "dark-mode"
        );

    }

    $("#darkMode").click(
        function () {

            $("body").toggleClass(
                "dark-mode"
            );

            if (
                $("body").hasClass(
                    "dark-mode"
                )
            ) {

                localStorage.setItem(
                    "darkMode",
                    "enabled"
                );

            } else {

                localStorage.setItem(
                    "darkMode",
                    "disabled"
                );

            }

        }
    );

    // ==========================
    // THEME SWITCHER
    // ==========================

    $(".theme-btn").click(
        function () {

            let theme =
                $(this).data(
                    "theme"
                );

            $("body").removeClass(
                "theme-blue theme-green theme-red"
            );

            $("body").addClass(
                "theme-" + theme
            );

        }
    );

    // ==========================
    // SEARCH PORTFOLIO
    // ==========================

    $("#search").on(
        "keyup",
        function () {

            let value =
                $(this)
                .val()
                .toLowerCase();

            $(".portfolio-item")
            .filter(function () {

                $(this).toggle(

                    $(this)
                    .text()
                    .toLowerCase()
                    .indexOf(value) > -1

                );

            });

        }
    );

    // ==========================
    // PORTFOLIO MODAL
    // ==========================

    $(".detail-btn").click(
        function () {

            const title =
                $(this).data(
                    "title"
                );

            const desc =
                $(this).data(
                    "desc"
                );

            $("#modalTitle")
                .text(title);

            $("#modalDesc")
                .text(desc);

            const modal =
                new bootstrap.Modal(
                    document.getElementById(
                        "portfolioModal"
                    )
                );

            modal.show();

        }
    );

    // ==========================
    // PRICING
    // ==========================

    $(".pilih-paket").click(
        function () {

            let paket =
                $(this).data(
                    "paket"
                );

            $("#pricingNotification")
                .html(

                    `<div class="alert alert-success">
                    Paket ${paket} berhasil dipilih!
                    </div>`

                );

        }
    );

    // ==========================
    // CONTACT FORM
    // ==========================

    $("#kirim").click(
        function () {

            let nama =
                $("#nama").val();

            let email =
                $("#email").val();

            let pesan =
                $("#pesan").val();

            if (
                nama === "" ||
                email === "" ||
                pesan === ""
            ) {

                $("#hasil").html(

                    `<div class="alert alert-danger">
                    Semua data wajib diisi!
                    </div>`

                );

            } else {

                $("#hasil").html(

                    `<div class="alert alert-success">
                    Pesan berhasil dikirim!
                    </div>`

                );

            }

        }
    );

    // ==========================
    // NEWSLETTER
    // ==========================

    $("#subscribeBtn").click(
        function () {

            let email =
                $("#newsletterEmail")
                .val();

            if (email === "") {

                $("#subscribeResult")
                .html(

                    `<div class="alert alert-danger">
                    Email wajib diisi!
                    </div>`

                );

            } else {

                $("#subscribeResult")
                .html(

                    `<div class="alert alert-success">
                    Subscribe berhasil!
                    </div>`

                );

                $("#newsletterEmail")
                .val("");

            }

        }
    );

});

// ==========================
// COUNTER
// ==========================

function counter(id, target) {

    let count = 0;

    let speed =
        target / 100;

    let interval =
        setInterval(function () {

            count += speed;

            $(id).text(
                Math.floor(count)
            );

            if (
                count >= target
            ) {

                $(id).text(target);

                clearInterval(
                    interval
                );

            }

        }, 20);

}

counter("#clientCount", 500);
counter("#projectCount", 1200);
counter("#teamCount", 50);
counter("#awardCount", 25);

// ==========================
// SCROLL TOP
// ==========================

$(window).scroll(
    function () {

        if (
            $(this)
            .scrollTop() > 300
        ) {

            $("#scrollTopBtn")
            .fadeIn();

        } else {

            $("#scrollTopBtn")
            .fadeOut();

        }

    }
);

$("#scrollTopBtn").click(
    function () {

        $("html, body")
        .animate(
            {
                scrollTop: 0
            },
            500
        );

    }
);

// ==========================
// COPYRIGHT YEAR
// ==========================

$("#year").text(
    new Date()
    .getFullYear()
);