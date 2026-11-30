$(document).ready(function() {
    // 1. Header Hamburger Menu Toggle //
    $('#menu_toggle').on('click', function() {
        // Show or Hide the Mobile Navigation via CSS .active class //
        $('#main_nav').toggleClass('active');

        // Update aria-expanded for Screen Reader Accessibility & Swap Hamburger/Close Icon //
        const isOpen = $('#main_nav').hasClass('active');
        $(this).attr('aria-expanded', isOpen);
        $(this).find('i').toggleClass('fa-bars fa-xmark');
    });
    // Close Mobile Navigation Menu When Any Nav Link is Clicked //
    $('.main_nav_link').on('click', function() {
        if ($('#main_nav').hasClass('active')) {
            $('#main_nav').removeClass('active');
            $('#menu_toggle').attr('aria-expanded', 'false');
            $('#menu_toggle').find('i').removeClass('fa-xmark').addClass('fa-bars');
        }
    });
    // 2. Footer "See More Information" Accordion Dropdown //
    $('#footer_info_toggle').on('click', function() {
        // Expand/Collapse the Sub Links & Rotate the Chevron Icon via .open //
        $('#footer_info_list').toggleClass('active');
        $(this).toggleClass('open');

        // Sync aria-expanded with Current Dropdown Visibility //
        const isOpen = $('#footer_info_list').hasClass('active');
        $(this).attr('aria-expanded', isOpen);
    });
    // 3. Lineup Card Tap to Toggle (On & Off) //
    // Mirrors Desktop Hover Crossfade on Touchscreens Without Sticky Hover States //
    $('.lineup_card').on('click', function(e) {
        // Allows Artist Name Links to Navigate to artists.html //
        if ($(e.target).closest('a').length) return;
        // Resets any other open Artist Card before toggling the Tapped on/off //
        $('.lineup_card').not(this).removeClass('active');
        $(this).toggleClass('active');
    });
    // 4. Dates Card Tap to Toggle (On & Off) //
    $('.dates_card').on('click', function(e) {
        // Allows 'Ticket Info / Buy Tickets' links to behave normally //
        if ($(e.target).closest('a').length) return;

        // resets any other open Date Cards Before Toggling The Tapped Card On/Off //
        $('.dates_card').not(this).removeClass('active');
        $(this).toggleClass('active');
    });
    // 5. Scroll To Top Button (Show/Hide on Scroll & Smooth Scroll Click) //
    // Fade Button into View After scrolling 250px Down (Hide Again Near Top) //
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 250) {
            $('#scroll_top_btn').addClass('visible');
        } else {
            $('#scroll_top_btn').removeClass('visible');
        }
    });

    // Smoothly Animate Position Back to the Top (0px) over 500ms //
    $('#scroll_top_btn').on('click', function() {
        $('html, body').animate({ scrollTop: 0}, 500);
    });
    // 6. Featured Artist card Click Toggle (Hover Lock, Moves Names, Reveals Social Icons) //
    $('.featured_card').on('click', function(e) {
    // Allows Clicking The Social Media Links Without Closing The Card //
        if ($(e.target).closest('.artist_socials_overlay a').length) return;

        // Closes Any Other Open Artist Card Before Toggling The Clicked Card //
        $('.featured_card').not(this).removeClass('active');
        $(this).toggleClass('active');
    });
    // 7. Page-Load Entrance Reveal //
    $('.load_reveal').each(function(index) {
        const $el = $(this);
        setTimeout(function() {
            $el.addClass('is-loaded');
        }, index * 150);
    });
    // 8. Festival Gallery Infinite Slideshow Carousel (Ato Play & Maunual) //
    const $slides = $('.carousel_slide');
    const $dots = $('.carousel_dot');
    const totalSlides = $slides.length;
    let currentIndex = 0;
    let autoSlideTimer;

    function goToSlide(index) {
        // Wraps forward (4-0) and backward (0-4) //
        currentIndex = (index + totalSlides) % totalSlides;

        $slides.removeClass('active show_treated').eq(currentIndex).addClass('active');
        $dots.removeClass('active').eq(currentIndex).addClass('active');
    }
    // Start & Reset Auto Scroll (3s) //
    function startAutoSlide() {
        clearInterval(autoSlideTimer);
        if (totalSlides > 1) {
            autoSlideTimer = setInterval(function() {
                goToSlide(currentIndex + 1);
            }, 3000);
        }
    }
    function stopAutoSlide() {
        clearInterval(autoSlideTimer);
    }
    // Pause Auto Scroll While Hovering //
    $('.gallery_carousel').on('mouseenter', stopAutoSlide).on('mouseleave', startAutoSlide);

    // Chevron Clicks (Previous & Next) //
    $('.next_arrow').on('click', function(e) {
        e.stopPropagation();
        goToSlide(currentIndex + 1);
        startAutoSlide();
    });
    $('.prev_arrow').on('click', function(e) {
        e.stopPropagation();
        goToSlide(currentIndex - 1);
        startAutoSlide();
    });
    // Indicator Dot Clicks //
    $('.carousel_dot').on('click', function(e) {
        e.stopPropagation();
        const targetIndex = $(this).data('slide');
        goToSlide(targetIndex);
        startAutoSlide();
    });
    // Mobile Tap Toggle for Image Hover Effect //
    $('.gallery_carousel').on('click', function() {
        const $currentSlide = $slides.eq(currentIndex);
        $currentSlide.toggleClass('show_treated');

        if ($currentSlide.hasClass('show_treated')) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }
    });
    // Auto Scroll on Page Load //
    startAutoSlide();
    // 9. Auto Open Linked Artist Card when Arriving via # //
    if (window.location.hash) {
        const $targetCard = $(window.location.hash + '.featured_card');
        if ($targetCard.length) {
            $targetCard.addClass('active');
        }
    }
});