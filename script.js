// ===== Mobile Hamburger Menu Toggle =====
$(document).ready(function () {
    const $hamburger = $('.hamburger');
    const $navbar = $('.navbar');
    const $body = $('body');
    const $menuLinks = $('.navbar .menu li a');

    function toggleMenu() {
        $navbar.toggleClass('active');
        $body.toggleClass('no-scroll');
    }

    function closeMenu() {
        $navbar.removeClass('active');
        $body.removeClass('no-scroll');
    }

    // Toggle on hamburger click or keyboard Enter/Space
    $hamburger.on('click keydown', function (e) {
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        e.stopPropagation();
        if (e.type === 'keydown') e.preventDefault();
        toggleMenu();
    });

    // Close menu when a nav link is clicked
    $menuLinks.on('click', function () {
        closeMenu();
    });

    // Close menu when clicking outside or overlay background
    $(document).on('click', function (e) {
        if ($navbar.hasClass('active') && !$(e.target).closest('.navbar').length) {
            closeMenu();
        }
    });

    // Close menu on Escape key press
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $navbar.hasClass('active')) {
            closeMenu();
        }
    });

    // Close menu automatically on window resize if resizing back to desktop width
    $(window).on('resize', function () {
        if ($(window).width() > 900 && $navbar.hasClass('active')) {
            closeMenu();
        }
    });

    // ===== Initialize Owl Carousel =====
    $(".carousel").owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            }
        }
    });
});

// Function to handle EmailJS submission
function sendMail(e) {
    // 1. Prevent form from refreshing the page
    if (e && e.preventDefault) {
        e.preventDefault();
    }

    // 2. Collect input values safely
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    // Simple client-side check
    if (!nameInput.value || !emailInput.value || !subjectInput.value || !messageInput.value) {
        alert("Please fill in all fields before sending.");
        return;
    }

    var params = {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value
    };

    const serviceID = "service_yldi9t9";
    const templateID = "template_konrkql";

    // 3. Send email via EmailJS
    emailjs.send(serviceID, templateID, params)
        .then(function (res) {
            // Clear inputs
            nameInput.value = "";
            emailInput.value = "";
            subjectInput.value = "";
            messageInput.value = "";
            alert("Your message was sent successfully!");
        })
        .catch(function (err) {
            console.error("EmailJS Error details:", err);
            // Shows exact error in alert box for quick diagnosis
            alert("Failed to send message!\nStatus: " + (err.status || "Unknown") + "\nDetail: " + (err.text || JSON.stringify(err)));
        });
}