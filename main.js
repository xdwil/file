const $license_item = 'toko-whatsapp-blogger-template';

// --- Main Application Logic ---
$(document).ready(function() {

    // 1. High-Res Image Replacer
    $('img[src]').each(function() {
        var src = $(this).attr('src');
        if (src) {
            src = src.replace('1.bp.blogspot.com', 'lh3.googleusercontent.com');
            src = src.replace('2.bp.blogspot.com', 'lh3.googleusercontent.com');
            src = src.replace('3.bp.blogspot.com', 'lh3.googleusercontent.com');
            src = src.replace('4.bp.blogspot.com', 'lh3.googleusercontent.com');
            $(this).attr('src', src);
        }
    });

    // 2. High-Res Anchor Links (Lightboxes)
    $('.itemPost .productPhoto a').each(function() {
        var href = $(this).attr('href');
        if (href) {
            href = href.replace('4.bp.blogspot.com', 'lh3.googleusercontent.com');
            href = href.replace('1.bp.blogspot.com', 'lh3.googleusercontent.com');
            href = href.replace('2.bp.blogspot.com', 'lh3.googleusercontent.com');
            href = href.replace('3.bp.blogspot.com', 'lh3.googleusercontent.com');
            $(this).attr('href', href);
        }
    });

    // 3. Initialize Owl Carousel
    $('#slideHome .owl-carousel').owlCarousel();

    // 4. Virtual Products Logic
    if (typeof tw_config !== 'undefined' && tw_config['virtual_products']) {
        $('.productQty').remove();
        $('.productCheckoutInfo .totalqty').closest('.item').remove();
        $('.productCheckoutInfo .ongkir').css('display', 'none');
        $('.productCheckoutInfo .totalqty').remove();
    }

    // 5. YouTube Thumbnail Replacer
    $('a[href*="https://www.youtube.com/watch?v="]').each(function() {
        var href = $(this).attr('href');
        var video_id = href.split('v=')[1];
        var ampersandPosition = video_id.indexOf('&');
        if (ampersandPosition != -1) {
            video_id = video_id.substring(0, ampersandPosition);
        }

        $(this).attr('href', 'https://www.youtube.com/embed/' + video_id + '?autoplay=1');
        $(this).addClass('popWin videoYoutube');
        var thumbUrl = 'https://img.youtube.com/vi/' + video_id + '/maxresdefault.jpg';
        $(this).attr('style', 'background-image:url("' + thumbUrl + '");');
    });

    // 6. Quick Edit Buttons (Admin)
    $('.quickedit').removeAttr('onclick');
    $('.quickedit img').removeAttr('target');
    $('.quickedit').addClass('popWin');
    $('.quickedit img').attr('data-popWidth', 900);
    $('.widget-item-control').remove();
    $('.quickedit img').attr('src', 'https://resources.blogblog.com/img/icon18_wrench_allbkg.png');

    // 7. Social Media Links
    if (typeof tw_socmed !== 'undefined') {
        var socialMediaList = tw_socmed;
        $.each(socialMediaList, function(platform, url) {
            if (platform != null && url != '') {
                $('.followBtn').append('<a href="' + url + '" class="' + platform + '"><i class="icon ion-logo-' + platform + '"></i></a>');
            }
        });
    }

    // 8. Page Loader
    $('#page-loader').fadeOut(500);
    $(window).on('beforeunload', function() {
        $('.poptamv').removeClass('open');
        $.magnificPopup.close();
        $('#page-loader').fadeIn(500).delay(1000).fadeOut(1000);
    });

    // 9. Lazy Load Background Images
    $(window).on('scroll', function() {
        $('.lazy-bg').each(function() {
            var dataSrc = $(this).attr('data-src');
            if (dataSrc) {
                $(this).attr('src', dataSrc);
                $(this).removeAttr('data-src');
            }
        });

        // 10. Local Storage / Session Storage for Notifications
        var homeUrl = location.href.split('/')[0] + '//' + location.href.split('/')[2] + '/';
        var canonicalUrl = location['href'].split('/')[0] + '//' + location.href.split('/')[2] + '/?m=1';

        if ((!localStorage.getItem('ss_notif') && location.href == homeUrl) || location.href == canonicalUrl) {
            $('.btnNotif').trigger('click');
            localStorage.setItem('ss_notif', 1);
        }

        // 11. Image Source Cleanup
        $('.content img').each(function() {
            var src = $(this).attr('src');
            if (src) {
                src = src.replace('4.bp.blogspot.com', 'lh3.googleusercontent.com');
                src = src.replace('2.bp.blogspot.com', 'lh3.googleusercontent.com');
                src = src.replace('3.bp.blogspot.com', 'lh3.googleusercontent.com');
                src = src.replace('1.bp.blogspot.com', 'lh3.googleusercontent.com');
                $(this).attr('src', src);
                $(this).removeAttr('src');
            }
        });

        // 12. Lazy Load Data-Src (Generic)
        $('.lazy-bg[data-src]').each(function() {
            var dataSrc = $(this).attr('data-src');
            if (dataSrc) {
                dataSrc = dataSrc.replace('1.bp.blogspot.com', 'lh3.googleusercontent.com');
                dataSrc = dataSrc.replace('2.bp.blogspot.com', 'lh3.googleusercontent.com');
                dataSrc = dataSrc.replace('3.bp.blogspot.com', 'lh3.googleusercontent.com');
                dataSrc = dataSrc.replace('4.bp.blogspot.com', 'lh3.googleusercontent.com');
                $(this).attr('style', 'background-image:url(' + dataSrc + ')');
                $(this).removeAttr('data-src');
                $(this).removeClass('lazy-bg');
            }
        });
    });

    // 13. Header Scroll Effect
    $(window).on('scroll', function() {
        $('#header').each(function() {
            $(window).scrollTop() >= 1 ? $(this).addClass('onScroll') : $(this).removeClass('onScroll');
        });
    });

    // 14. Product Title Tooltip
    $('.productTitle').each(function() {
        var fullTitle = $(this).find('a').text();
        $(this).attr('title', fullTitle);
    });

    // 15. Product Price Calculation
    $('.productPrice').each(function() {
        var originalPrice = $(this).text();
        var discountPercent = $(this).attr('data-discount-percent');

        if (!discountPercent || discountPercent == 0 || discountPercent == '') {
            var parentDiscount = $(this).closest('.itemPost').find('.data_discount');
            discountPercent = parentDiscount.text();
            parentDiscount.remove();
        }

        var discountedPrice = originalPrice - (originalPrice * discountPercent / 100);
        var finalPriceHTML = '';

        $(this).after('<span class="productPrice_after">Test</span>');

        if (!discountPercent || discountPercent == 0 || discountPercent == '') {
            $(this).next('.productPrice_after').html('<b>' + angkaToRp(originalPrice) + '</b>');
            finalPriceHTML = originalPrice;
        } else {
            $(this).next('.productPrice_after').html('<small><span>-' + discountPercent + '%</span><s>' + angkaToRp(originalPrice) + '</s></small><b>' + angkaToRp(discountedPrice) + '</b>');
            finalPriceHTML = discountedPrice;
        }

        $(this).attr('data-selected', finalPriceHTML);
        $(this).find('a').attr('data-price', finalPriceHTML);
    });

    // 16. Lightbox Initialization
    $('.productPhotoWrapper').each(function() {
        $(this).magnificPopup({
            type: 'image',
            verticalFit: false,
            gallery: {
                enabled: true
            },
            callbacks: {
                beforeOpen: function() {
                    this.st.image.markup = this.st.image.markup.replace('mfp-figure', 'mfp-figure mfp-with-anim');
                    this.st.mainClass = this.st.el.attr('data-effect');
                }
            },
            closeOnContentClick: true,
            midClick: true
        });
    });

    $('.productPhotoWrapper:not(.gallery) a').each(function() {
        $(this).addClass('lightbox');
    });

    // 17. Background Image URL Fixes
    $(window).on('load', function() {
        $('.content img').each(function() {
            var $this = $(this);
            var src = $(this).attr('src');
            if (src && src.indexOf('http') != -1) {
                var newSrc = src.split('=')[0].replace('1.bp.blogspot.com', '') + '=w640-h640-c';
                $this.removeAttr('style');
                $this.attr('style', 'background-image:url(' + newSrc + ')');
            }
        });

        $('.imgFollow').each(function() {
            var $this = $(this);
            var dataSrc = $(this).attr('data-src');
            if (dataSrc && dataSrc.indexOf('http') != -1) {
                var baseSrc = dataSrc.split('=')[0];
                var newSrc = baseSrc.replace('url("', '') + '=s0';
                var cleanSrc = baseSrc.replace('1.bp.blogspot.com', '') + '=s0';
                $this.removeAttr('style');
                $this.attr('href', newSrc);
                $this.attr('style', 'background-image:url(' + cleanSrc + ')');
            }
        });
    });

    // 18. Gallery Initialization
    $('.gallery').each(function() {
        $(this).magnificPopup({
            delegate: 'a',
            type: 'image',
            preload: [1, 2],
            verticalFit: false,
            gallery: {
                enabled: true
            },
            closeOnContentClick: true,
            midClick: true
        });
    });

    // 19. Lightframe
    $('.lightframe').magnificPopup({
        type: 'iframe',
        mainClass: 'mfp-fade',
        preloader: false,
        fixedContentPos: false
    });

    // 20. Checkout Logic
    $('.tombol-wa').on('click', function() {
        $('#checkoutWhatsApp').addClass('open');
        var title = $(this).attr('data-title');
        var href = $(this).attr('href');
        $(href).addClass('open');
        $(href).find('.title-content').html(title);

        if ($(this).attr('data-img') != null) {
            var img = $(this).attr('data-img');
            $(href).find('.img img').show();
            $(href).find('.img img').attr('src', img);
        }

        if ($(this).attr('data-popWidth') != null) {
            var width = $(this).attr('data-popWidth');
            $(href).find('.wrap').attr('style', 'max-width:' + width + 'px!important;');
        }

        if ($(this).attr('data-note') != null) {
            var note = $(this).attr('data-note');
            $(href).find('.note').show();
            $(href).find('.note').html(note);
        }
    });

    // 21. Close Popups
    $('.closeTamv').on('click', function() {
        $('body').removeClass('hideScroll');
        $(this).closest('.poptamv').removeClass('open');
    });

    $(document).mouseup(function(e) {
        if (e.target.id === 'checkoutWhatsApp') {
            $('.closeTamv').trigger('click');
        }
    });

    // 23. Audio Notification
    if (typeof pageMode !== 'undefined' && pageMode != 'related') {
        var audio = document.createElement('audio');
        audio.src = 'https://kangrian.github.io/TokoWhatsApp/wa.mp3';
        audio.preload = 'auto';

        if (sessionStorage.getItem('load_notif') === null) {
            audio.addEventListener('canplaythrough', function() {
                setTimeout(function() {
                    $('.waFix').addClass('show');
                }, 3700);
            }, false);
        }
    }

    // 24. Floating WhatsApp Button
    $(document).on('click', '.waFix', function() {
        $(this).removeClass('show');
        sessionStorage.setItem('load_notif', false);
    });

    // 25. Form Input Handling
    $(document).on('keypress', '.formWA input, .formWA textarea', function(event) {
        if (event.keyCode === 13) {
            $(this).closest('.formWA').find('.submit').trigger('click');
        }
    });

    // 26. Dynamic Placeholders
    $('.formWA .wajib').each(function() {
        var placeholder = $(this).attr('placeholder');
        var label = $(this).parents('label');
        $('<span class="validasi"><b>' + placeholder + '</b> (dibutuhkan)</span>').appendTo(label);
    });

    // 27. Input Focus Validation
    $(document).on('keyup', '.formWA .wajib', function() {
        if ($(this).val() != '') {
            $(this).addClass('focus');
            $(this).parents('label').find('.validasi').removeClass('show');
        }
    });

    $(document).on('blur', '.wajib', function() {
        $(this).removeClass('focus');
        $(this).parents('label').find('.validasi').removeClass('show');
    });

    // 29. Submit Form Handler
    $(document).on('click', '.formWA .submit', function() {
        // Pass 'this' (the button) so the function can use it
        return sendWhatsApp($(this).closest('.poptamv').attr('id'), this), false;
    });

    // 30. Phone Number Formatting
    $('.formWA .hp').each(function() {
        $(this).attr('type', 'tel').attr('placeholder', 'No. HP ( Aktif )..').removeClass('wajib').addClass('hp');
        $(this).closest('.item').find('i').removeClass('ion-md-mail').addClass('ion-md-phone-portrait');
        $(this).parent('.item').find('.validasi').remove();
    });

    // 31. Re-position Phone Number field
    $('.formWA .hp').parents('.item').insertBefore('.formWA .alamat');

    // --- WhatsApp Sending Logic ---
    function sendWhatsApp(formID, btnElement) {
        var isValid = true;

        // Validate Select Inputs
        $('#' + formID + ' .formWA select').each(function() {
            if ($.trim($(this).val()) == '' || $.trim($(this).val()) == 'default') {
                $(this).addClass('focus');
            }
        });

        // Validate Text Inputs
        $('#' + formID + ' .formWA .wajib').each(function() {
            if ($.trim($(this).val()) == '') {
                isValid = false;
                $(this).parents('label').find('.validasi').addClass('show');
                $(this).focus();
                return false;
            } else {
                if ($.trim($(this).val()) == 'default') {
                    isValid = false;
                    $(this).parents('label').find('.validasi').addClass('show');
                    return false;
                }
            }
        });

        if (isValid === true) {
            var url = '';
            var waBaseUrl = 'https://api.whatsapp.com/send';

            if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                waBaseUrl = 'whatsapp://send';
            }

            // Case 1: General Contact Form
            if (formID == 'kirimWhatsApp') {
                var adminName = tw_config['nama_admin'];
                var greeting = tw_config['pesan_salam'];
                var countryCode = 92; // Pakistan
                var whatsappNumber = tw_config['no_whatsapp'];

                var titleContent = $('#' + formID + ' .title-content').text();
                var customerName = $('#' + formID + ' .nama').val();
                var customerEmail = $('#' + formID + ' .email').val();
                var customerMessage = $('#' + formID + ' .pesan').val();

                url = waBaseUrl + '?phone=' + countryCode + whatsappNumber + '&text=' + greeting + ' ' + adminName + '.. ' + titleContent + '%0A%0A' +
                    customerName + '%0A' + 'Atas Nama.%0A*' + customerEmail + '*%0A%0A' + customerMessage + '%0A%0A' + 'via ' + location.href;

            } else {
                // Case 2: Checkout Form
                if (formID == 'checkoutWhatsApp') {
                    var adminName = tw_config['nama_admin'];
                    var greeting = tw_config['pesan_salam'];
                    var countryCode = 92; // Pakistan
                    var whatsappNumber = tw_config['no_whatsapp'];

                    var productName = $('#' + formID + ' .productCheckoutInfo .infoTitle').text();
                    var productOptionInfo = $('#' + formID + ' .productOptionInfo').text();
                    var productTotal = $('#' + formID + ' .productCheckoutInfo .total').text();
                    var customerName = $('#' + formID + ' .nama').val();
                    var customerEmail = $('#' + formID + ' .email').val();
                    var paymentMethod = $('#' + formID + ' .pembayaran').val();
                    var customerAddress = $('#' + formID + ' .alamat').val();
                    var customerNote = $('#' + formID + ' .catatan').val();

                    if (tw_config['marketplace']) {
                        url = waBaseUrl + '?phone=' + countryCode + whatsappNumber + '&text=' + greeting + ' ' + adminName + '.. ' +
                            'saya mau beli *' + productName + ' (' + productOptionInfo + ')%0A%0A' +
                            '— — — — — — — — — — — — — — — —%0A%0A' +
                            productTotal + '%0A' +
                            '— — — — — — — — — — — — — — — —%0A%0A' +
                            '*Alamat :*%0A' + customerAddress + '%0A' +
                            '*Catatan :*%0A' + customerNote + '%0A' +
                            '*Metode Pembayaran :*%0A' + paymentMethod + '%0A%0A' +
                            'Atas Nama.%0A*' + customerName + '* (' + customerEmail + ')%0Avia ' + location.href;
                    } else {
                        url = waBaseUrl + '?phone=' + countryCode + whatsappNumber + '&text=' + greeting + ' ' + adminName + '.. ' +
                            'saya mau beli *' + productName + ' (' + productOptionInfo + ')' +
                            '%0A%0A' + productTotal + '%0A' +
                            '— — — — — — — — — — — — — — — —%0A%0A' +
                            '*Alamat :*%0A' + customerAddress + '%0A' +
                            '*Catatan :*%0A' + customerNote + '%0A' +
                            '*Metode Pembayaran :*%0A' + paymentMethod + '%0A%0A' +
                            'Atas Nama.%0A*' + customerName + '* (' + customerEmail + ')%0Avia ' + location.href;
                    }
                } else {
                    alert('id tidak ditemukan');
                    return false;
                }
            }

            // Open WhatsApp
            $(btnElement).attr('href', url);
            var w = 960;
            var h = 540;
            var left = Number(screen.width / 2 - w / 2);
            var tops = Number(screen.height / 2 - h / 2);
            var popupWindow = window.open(url, '', 'toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=yes, resizable=1, copyhistory=no, width=' + w + ', height=' + h + ', top=' + tops + ', left=' + left);
            if (popupWindow) popupWindow.focus();
            return false;
        }
    }

    // 32. Generic Popup Window
    $(document).on('click', '.popWin', function() {
        var href = $(this).attr('href');
        var width = $(this).attr('data-popWidth');
        var height = $(this).attr('data-popHeight');

        if (width == null) width = 960;
        if (height == null) height = 540;

        var left = Number(screen.width / 2 - width / 2);
        var tops = Number(screen.height / 2 - height / 2);
        var popupWindow = window.open(href, '', 'toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=yes, resizable=1, copyhistory=no, width=' + width + ', height=' + height + ', top=' + tops + ', left=' + left);
        if (popupWindow) popupWindow.focus();
        return false;
    });

    // 33. Dropdown Menu
    $('.LinkList li a:contains("_")').each(function() {
        $(this).parent('li').addClass('dd');
        $(this).parent('li').append('<ul></ul>');
        $(this).attr('href', 'javascript:void(0)');
    });

    $('.LinkList li.dd').each(function() {
        var text = $(this).text().replace('_', '');
        $(this).text(text);
    });

    // 34. Accordion
    $('.tw_category .Label').on('click', function() {
        $(this).find('ul').toggle();
        $(this).toggleClass('active');
    });

    // 35. Menu Toggles
    $('.btnMenu, .closeMenu').on('click', function() {
        $('.tw_menu .LinkList').slideToggle();
        $('.closeMenuCategory').toggle();
        $('.btnMenu').find('i').toggleClass('ion-md-close');
        $('.btnMenu').find('i').toggleClass('ion-ios-arrow-up');
        $('.tw_category .Label').hide();
    });

    // 36. Category Toggle
    $('.btnCategory').on('click', function() {
        $('.tw_category .Label').slideToggle();
    });

    // 37. Search Toggles
    $('.btnSearch').on('click', function() {
        $('.tw_search').show();
        $('.headerSearch form .text').focus();
    });

    $('.headerSearch form .text').on('click', function() {
        $('.headerSearch').show();
    });

    $('.headerSearch i.ion-md-close').on('click', function() {
        $('.tw_search').hide();
        $('.headerSearch form .text').val('');
    });

    // 38. Facebook Pixel
    if (typeof tw_config !== 'undefined' && (tw_config['FBPixel_ID'] != null || tw_config['FBPixel_ID'] != '')) {
        (function(f, b, e, v, n, t, s) {
            if (f.fbq) return;
            n = f.fbq = function() {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = !0;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = !0;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

        fbq('init', tw_config['FBPixel_ID']);

        if (typeof pageMode !== 'undefined' && pageMode != 'related') {
            fbq('track', 'PageView');
            $('<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=' + tw_config['FBPixel_ID'] + '&amp;ev=PageView&amp;noscript=1"/></noscript>').appendTo('body');
        }

        // Track ViewContent
        $('.productPhotoWrapper a').each(function() {
            var contentName = $(this).closest('.itemPost').find('.productTitle').text();
            $(this).on('click', function() {
                fbq('track', 'ViewContent', {
                    'value': contentName,
                    'currency': 'PKR'
                });
            });
        });

        // Track InitiateCheckout
        $('.productOrder a.tombol-wa').on('click', function() {
            fbq('track', 'InitiateCheckout');
        });

        // Track Purchase
        $('.formWA .submit').on('click', function() {
            var value = rpToAngka($('.productCheckoutInfo .total').text());
            fbq('track', 'Purchase', {
                'value': value,
                'currency': 'PKR'
            });
        });

        // Track Contact
        $('.poptamv-btn.waFix').on('click', function() {
            fbq('track', 'Contact');
        });
    }

    // 39. Favicon fetcher
    $(window).on('load', function() {
        $('.productCheckoutMP a').each(function() {
            var href = $(this).attr('href');
            if (href) {
                var domain = href.split('/')[2];
                $('img', this).attr('src', 'https://www.google.com/s2/favicons?domain=' + domain);
            }
        });
    });

});
