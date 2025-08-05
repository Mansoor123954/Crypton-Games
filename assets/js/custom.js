var sw = $(window).width();
var sh = $(window).height();

$(window).on('load', function () {

    setTimeout(function() {
        $(".loader-first").fadeOut("slow");
        $('html').removeClass('loadjs');
    }, 1000);

    if($(document).find('img').hasClass('svg-convert')) {
        $('.svg-convert').svgConvert({onComplete: function() {
            }
        });
    }

    setTimeout(function () {

        /* ---------------- In View Animation -------------------- */
        $('.animate').bind('inview', function (event, isInView) {
            if (isInView) {
                var animate = $(this).attr('data-animation');
                var speedDuration = $(this).attr('data-duration');
                var $t = $(this);
                setTimeout(function () {
                    $t.removeClass('animate');
                    $t.addClass(animate + ' animated');
                }, speedDuration);
            }
        });

        $('img').each(function () {
            var $element = $(this);
            if (sw > 767) {
                if ($element[0].hasAttribute('data-desktop-src')) {
                    var imageUrl = $element.attr("data-desktop-src");
                    $element.attr("src", imageUrl);
                    $element.removeAttr('data-desktop-src');
                    $element.removeAttr('data-mobile-src');
                } else if ($element[0].hasAttribute('data-both-src')) {
                    var imageUrl = $element.attr("data-both-src");
                    $element.attr("src", imageUrl);
                    $element.removeAttr('data-both-src');
                }
            } else {
                if($element[0].hasAttribute('data-mobile-src')) {
                    var imageUrl = $element.attr("data-mobile-src");
                    $element.attr("src", imageUrl);
                    $element.removeAttr('data-desktop-src');
                    $element.removeAttr('data-mobile-src');
                } else if ($element[0].hasAttribute('data-both-src')) {
                    var imageUrl = $element.attr("data-both-src");
                    $element.attr("src", imageUrl);
                    $element.removeAttr('data-both-src');
                }
            }
        });

        $('.js-hero .hero__img').each(function () {
            var $element = $(this);
            if (sw > 767) {
                if ($element[0].hasAttribute('data-desktop-bg')) {
                    var imageUrl = $element.attr("data-desktop-bg");
                    $element.attr("style", "background-image:url(" + imageUrl + ")");
                    $element.removeAttr('data-desktop-bg');
                    $element.removeAttr('data-mobile-bg');
                }
            } else {
                if($element[0].hasAttribute('data-mobile-bg')) {
                    var imageUrl = $element.attr("data-mobile-bg");
                    $element.attr("style", "background-image:url(" + imageUrl + ")");
                    /*$element.removeAttr('data-bgimg');
                    $element.removeAttr('data-bgimg-mob');*/
                }
            }
        });

    }, 200);

});


$(document).ready(function() {

    if (sw > 1025) {
        if ((sw < 1400) && (sh >900)) {

        } else {
            fontResizer();
        }
    }

    $(".submenu").mouseover(function(){
        if(sw > 1025) {
            $(this).find('.meagamenu_main').addClass('active');
        }
    });
    $(".submenu").mouseout(function(){
        if(sw > 992) {
            $(this).find('.meagamenu_main').removeClass('active');
        }
    });

    $('.submenu .chevron').click(function() {
        if ((sw < 1100) || ((sw < 1400) && (sw > 1300) && (sh > 900))) {
            var $sthis = $(this).parent().find('.mega--menu');
            if ($sthis.is(":visible")) {
                $sthis.slideUp();
            } else {
                $('.mega--menu').slideUp();
                $sthis.slideDown();
            }
        } else {
            $(this).parent().find('.meagamenu_main').addClass('active');
        }
    });

    $('.menu__sign').click(function() {
        if(sw < 992) {
            var $sthis = $(this).parent().find('.mega--menu');
            if ($sthis.is(":visible")) {
                $sthis.slideUp();
            } else {
                $('.mega--menu').slideUp();
                $sthis.slideDown();
            }
            if($(this).hasClass('open')){
                $('.menu__sign').removeClass('open');
            }else{
                $('.menu__sign').removeClass('open');
                $(this).addClass('open');
            }
        } else {
            $(this).parent().find('.meagamenu_main').addClass('active');
        }

    });

    var path = window.location.pathname.split("/").pop();
    var target = $('.navigation a[href="/' + path + '"]');
    target.addClass('active');

    setTimeout(function () {
        var interleaveOffset = 0.5;

        var swiperOptions = {
            loop: true,
            speed: 1000,
            watchSlidesProgress: true,
            navigation: {
                nextEl: ".js-heronav .swiper-button-next",
                prevEl: ".js-heronav .swiper-button-prev"
            },
            // autoplay: {
            //     disableOnInteraction: false,
            //     delay: 5000,
            // },
            on: {
                progress: function() {
                    var hswiper = this;
                    for (var i = 0; i < hswiper.slides.length; i++) {
                        var slideProgress = hswiper.slides[i].progress;
                        var innerOffset = hswiper.width * interleaveOffset;
                        var innerTranslate = slideProgress * innerOffset;
                        hswiper.slides[i].querySelector(".hero__img").style.transform =
                            "translate3d(" + innerTranslate + "px, 0, 0)";
                    }
                },
                touchStart: function() {
                    var hswiper = this;
                    for (var i = 0; i < hswiper.slides.length; i++) {
                        hswiper.slides[i].style.transition = "";
                    }
                },
                setTransition: function(speed) {
                    var hswiper = this;
                    for (var i = 0; i < hswiper.slides.length; i++) {
                        hswiper.slides[i].style.transition = speed + "ms";
                        hswiper.slides[i].querySelector(".hero__img").style.transition =
                            speed + "ms";
                    }
                }
            }
        };

        var heroSl = new Swiper(".js-hero .swiper-container", swiperOptions);

       // if ($(document).find('div').hasClass('mySwiper')) {
            var tokenomics = new Swiper('.mySwiper', {
                slidesPerView: 3,
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                loop: true,
                //spaceBetween: 15,
                //effect: 'fade',
                speed: 800,
                autoplay: {
                    pauseOnMouseEnter: false,
                    delay: 4000,
                },
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },
            });
        //}

        if ($(document).find('div').hasClass('exclusive__long')) {
            var exclusivelng = new Swiper('.exclusive__long .swiper-container', {
                slidesPerView: 'auto',
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                loop:true,
                spaceBetween: 30,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
                navigation: {
                    nextEl: ".js-exclusive .swiper-button-next",
                    prevEl: ".js-exclusive .swiper-button-prev"
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'fraction',
                },
                thumbs: {
                    swiper: exclusivedesc
                }
            });
        }



        if ($(document).find('div').hasClass('fslider')) {
            var introdesc = new Swiper('.fslider .swiper-container', {
                observer: true,
                observeParents: true,
                allowTouchMove:true,
                centeredSlides:true,
                loop:true,
                spaceBetween: 15,
                freeMode: true,
                speed: 3000,
                //effect: 'fade',
                autoplay: {
                    delay:.01,
                    disableOnInteraction: false
                },
                slidesPerView: 'auto',
                navigation: {
                    nextEl: ".js-intro .swiper-button-next",
                    prevEl: ".js-intro .swiper-button-prev"
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'fraction',
                },
            });
        }
        if ($(document).find('div').hasClass('fslider2')) {
            var introdesc = new Swiper('.fslider2 .swiper-container', {
                observer: true,
                observeParents: true,
                allowTouchMove:true,
                centeredSlides:true,
                loop:true,
                spaceBetween: 15,
                freeMode: true,
                speed: 4000,
                //effect: 'fade',
                autoplay: {
                    delay:.01,
                    disableOnInteraction: false
                },
                slidesPerView: 'auto',
                navigation: {
                    nextEl: ".js-intro .swiper-button-next",
                    prevEl: ".js-intro .swiper-button-prev"
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'fraction',
                },
            });
        }

        if ($(document).find('div').hasClass('offer__content')) {
            var offercontent = new Swiper('.offer__content .swiper-container', {
                slidesPerView: 1,
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                loop:true,
                //spaceBetween: 15,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
            });
        }

        if ($(document).find('div').hasClass('offer__img')) {
            var offerimg = new Swiper('.offer__img .swiper-container', {
                slidesPerView: 1,
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                loop:true,
                //spaceBetween: 15,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
                navigation: {
                    nextEl: ".js-offer .swiper-button-next",
                    prevEl: ".js-offer .swiper-button-prev"
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'fraction',
                },
                thumbs: {
                    swiper: offercontent
                },
            });
        }

        if ($(document).find('div').hasClass('intrest__caption')) {
            var intrestcap = new Swiper('.intrest__caption .swiper-container', {
                slidesPerView: 1,
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                effect: 'fade',
                loop:true,
                //spaceBetween: 15,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
                breakpoints: {
                    992: {
                        slidesPerView: 2,
                    },
                    767: {
                        slidesPerView: 1,
                    }
                },
            });
        }

        if ($(document).find('div').hasClass('intrest__slider')) {
            var intrestimg = new Swiper('.intrest__slider .swiper-container', {
                slidesPerView: 1,
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                effect: 'fade',
                loop:true,
                //spaceBetween: 15,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
                navigation: {
                    nextEl: ".js-intrest .swiper-button-next",
                    prevEl: ".js-intrest .swiper-button-prev"
                },
                thumbs: {
                    swiper: intrestcap
                },
                breakpoints: {
                    992: {
                        slidesPerView: 2,
                    },
                    767: {
                        slidesPerView: 1,
                    }
                },
            });
        }

        if ($(document).find('div').hasClass('luxury__slider')) {
            var luxuryslider = new Swiper('.luxury__slider .swiper-container', {
                slidesPerView: 'auto',
                observer: true,
                observeParents: true,
                allowTouchMove:false,
                loop:true,
                spaceBetween: 30,
                centeredSlides:true,
                speed: 800,
                autoplay: {
                    disableOnInteraction: false,
                    delay: 4000,
                },
                navigation: {
                    nextEl: ".js-discovernav .swiper-button-next",
                    prevEl: ".js-discovernav .swiper-button-prev"
                },
                breakpoints: {
                    992: {
                        slidesPerView: 2,
                    },
                    767: {
                        slidesPerView: 1,
                    }
                },
            });
        }

    }, 2000);


    $('.toggle-menu').click(function () {
        //$('html').toggleClass('open-menu');
        $(this).toggleClass('open');
        $('.navigation').toggleClass('active');
    });


    // $('a[href^="#"]').on('click',function (e) {
    //     e.preventDefault();
    //     var target = this.hash;
    //     var $target = $(target);
    //     $('html, body').stop().animate({
    //         'scrollTop': $target.offset().top
    //     }, 900, 'swing', function () {
    //         // window.location.hash = target;
    //     });
    // });

    $('.navigation a').click(function () {
        $('.navigation').removeClass('active');
        $('.toggle-menu').removeClass('open');
    });

    $('.hover__text').mouseenter(function () {
        $(this).text('Comingsoon');
    });
    $('.hover__text').mouseleave(function () {
        $(this).text('Bull’s Arena');
    });

    $("#accordion").on("hide.bs.collapse show.bs.collapse", e => {
        $(e.target)
            .prev()
            .find("i:last-child")
            .toggleClass("fa-minus fa-plus");
    });

});



function fontResizer() {
    var perc = parseInt(sw)/120;
    $('body').css('font-size', perc);
}

$(window).on('resize orientation', function() {
    sw = $(window).width();
    sh = $(window).height();
    if (sh < 450 && sw > 480 && sw < 820) {
        $('#portrait-warnning').css('display', 'flex');
    } else {
        $('#portrait-warnning').css('display', 'none');
    }

    setTimeout(function () {
        if (sw > 1025) {

            if ((sw < 1400) && (sw > 1300) && (sh > 900)) {

            } else {
                fontResizer();
            }
        }
    }, 500);
});


$(window).scroll(function(){
    if ($(this).scrollTop() > 50) {
        $('header').addClass('active');
    } else {
        $('header').removeClass('active');
    }
});


//jQuery time
var current_fs, next_fs, previous_fs; //fieldsets
var left, opacity, scale; //fieldset properties which we will animate
var animating; //flag to prevent quick multi-click glitches

$(".next").click(function(){
    if(animating) return false;
    animating = true;

    current_fs = $(this).parent();
    next_fs = $(this).parent().next();

    //activate next step on progressbar using the index of next_fs
    $("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");

    //show the next fieldset
    next_fs.show();
    //hide the current fieldset with style
    current_fs.animate({opacity: 0}, {
        step: function(now, mx) {
            //as the opacity of current_fs reduces to 0 - stored in "now"
            //1. scale current_fs down to 80%
            scale = 1 - (1 - now) * 0.2;
            //2. bring next_fs from the right(50%)
            left = (now * 50)+"%";
            //3. increase opacity of next_fs to 1 as it moves in
            opacity = 1 - now;
            current_fs.css({
                'transform': 'scale('+scale+')',
                'position': 'absolute'
            });
            next_fs.css({'left': left, 'opacity': opacity});
        },
        duration: 800,
        complete: function(){
            current_fs.hide();
            animating = false;
        },
        //this comes from the custom easing plugin
        easing: 'easeInOutBack'
    });
});

$(".previous").click(function(){
    if(animating) return false;
    animating = true;

    current_fs = $(this).parent();
    previous_fs = $(this).parent().prev();

    //de-activate current step on progressbar
    $("#progressbar li").eq($("fieldset").index(current_fs)).removeClass("active");

    //show the previous fieldset
    previous_fs.show();
    //hide the current fieldset with style
    current_fs.animate({opacity: 0}, {
        step: function(now, mx) {
            //as the opacity of current_fs reduces to 0 - stored in "now"
            //1. scale previous_fs from 80% to 100%
            scale = 0.8 + (1 - now) * 0.2;
            //2. take current_fs to the right(50%) - from 0%
            left = ((1-now) * 50)+"%";
            //3. increase opacity of previous_fs to 1 as it moves in
            opacity = 1 - now;
            current_fs.css({'left': left});
            previous_fs.css({'transform': 'scale('+scale+')', 'opacity': opacity});
        },
        duration: 800,
        complete: function(){
            current_fs.hide();
            animating = false;
        },
        //this comes from the custom easing plugin
        easing: 'easeInOutBack'
    });
});

$(".submit").click(function(){
    return false;
})


$('.minus').click(function () {
    var $input = $(this).parent().siblings().find('input.counter');
    var count = parseInt($input.val()) - 1;
    count = count < 1 ? 1 : count;
    $input.val(count);
    $input.change();

    var val1 = $(".counter").val();
    $('.eth_value').val(val1 * 0.08)
    return false;
});
$('.plus').click(function () {
    var $input = $(this).parent().siblings().find('input.counter');
    $input.val(parseInt($input.val()) + 1);
    $input.change();

    var val1 = $(".counter").val();
    var val2 = $(".eth_value");
    $('.eth_value').val(val1 * 0.08)
    //var $input2 = $(this).parent().siblings().find('input.eth_value');

    //$input2.val(parseInt($input2.val()) * $input.val());
    //$input2.change();

    /*var  eth_val = $(".teth").text();
    var org_value = $(".eth_value");
   // var total =  ;
   // console.log(eth_val);
    //console.log("==================");
    //console.log(org_value);
    console.log("==================");
    console.log(org_value.val() + 1);
    //$(".teth").text(total)*/
    return false;
});