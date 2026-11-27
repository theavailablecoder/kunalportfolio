(function ($) {
    "use strict";
    
    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
    });


    // Journey path scroll animation (progress line + train run along the track)
    var $journeys = $('.journey');
    if ($journeys.length) {
        var journeyTicking = false;

        var updateJourneys = function () {
            var windowHeight = $(window).height();
            var scrollTop = $(window).scrollTop();

            $journeys.each(function () {
                var $journey = $(this);
                var top = $journey.offset().top;
                var height = $journey.outerHeight();

                var start = top - windowHeight * 0.85;
                var end = top + height - windowHeight * 0.4;
                var progress = (scrollTop - start) / (end - start);
                progress = Math.max(0, Math.min(1, progress));

                var progressPx = progress * height;
                $journey.children('.journey-progress').css('height', progressPx + 'px');
                $journey.children('.journey-train').css('top', progressPx + 'px');

                $journey.find('.journey-item').each(function () {
                    var $item = $(this);
                    var $node = $item.find('.journey-node');
                    var nodeTop = $node.offset().top - top + ($node.outerHeight() / 2);
                    $item.toggleClass('active', progressPx >= nodeTop);
                });
            });

            journeyTicking = false;
        };

        var requestJourneyTick = function () {
            if (!journeyTicking) {
                window.requestAnimationFrame(updateJourneys);
                journeyTicking = true;
            }
        };

        $(window).on('scroll resize', requestJourneyTick);
        $(window).on('load', updateJourneys);
        updateJourneys();
    }


    // Dish gallery lightbox (click a tile to view the full image)
    var $dishTiles = $('.dish-tile');
    if ($dishTiles.length) {
        $dishTiles.append('<span class="dish-zoom"><i class="fa fa-expand"></i></span>');

        $dishTiles.on('click', function () {
            var $tile = $(this);
            var src = $tile.find('img').attr('src');
            var title = $tile.find('h4').text();
            var tag = $tile.find('.badge').text();
            var desc = $tile.find('.dish-desc').text();

            $('#dishLightboxImg').attr('src', src).attr('alt', title);
            $('#dishLightboxTag').text(tag);
            $('#dishLightboxTitle').text(title);
            $('#dishLightboxDesc').text(desc);

            var modalEl = document.getElementById('dishLightbox');
            var lightbox = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
            lightbox.show();
        });
    }

})(jQuery);

