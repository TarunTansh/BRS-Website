document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    const navigation = header && header.querySelector('.nav-links');
    if (!navigation) {
        return;
    }

    const translations = {
        en: { open: 'Open navigation menu', close: 'Close navigation menu', navigation: 'Main navigation' },
        hi: { open: 'नेविगेशन मेन्यू खोलें', close: 'नेविगेशन मेन्यू बंद करें', navigation: 'मुख्य नेविगेशन' },
        id: { open: 'Buka menu navigasi', close: 'Tutup menu navigasi', navigation: 'Navigasi utama' }
    };
    const labels = translations[document.documentElement.lang] || translations.en;
    const mobile = window.matchMedia('(max-width: 768px)');
    const toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.type = 'button';
    toggle.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
    navigation.id = navigation.id || 'main-navigation';
    if (!navigation.hasAttribute('aria-label')) {
        navigation.setAttribute('aria-label', labels.navigation);
    }
    toggle.setAttribute('aria-controls', navigation.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', labels.open);
    navigation.before(toggle);
    navigation.parentElement.classList.add('mobile-navigation');

    const setOpen = function(open) {
        navigation.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? labels.close : labels.open);
    };
    toggle.addEventListener('click', function() {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    navigation.addEventListener('click', function(event) {
        if (mobile.matches && event.target.closest('a')) {
            setOpen(false);
            toggle.focus();
        }
    });
    document.addEventListener('click', function(event) {
        if (mobile.matches && !header.contains(event.target)) {
            setOpen(false);
        }
    });
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });
    mobile.addEventListener('change', function() {
        setOpen(false);
        if (!mobile.matches && document.activeElement === toggle) {
            navigation.querySelector('a').focus();
        } else if (mobile.matches && navigation.contains(document.activeElement)) {
            toggle.focus();
        }
    });
});

// Tab switching functionality for "How it works" section
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});

// Handle image fallback for jpg/jpeg extensions in media gallery
document.addEventListener('DOMContentLoaded', function() {
    const mediaImages = document.querySelectorAll('.media-image');

    mediaImages.forEach(img => {
        img.addEventListener('error', function() {
            // If .jpg fails, try .jpeg
            if (this.src.endsWith('.jpg')) {
                this.src = this.src.replace('.jpg', '.jpeg');
            }
            // If .jpeg also fails, keep the broken image as-is
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const mediaGallery = document.querySelector('.media-gallery');
    const infographicTrigger = document.querySelector('.upskilling-infographic-trigger');

    if (!mediaGallery && !infographicTrigger) {
        return;
    }

    const translations = {
        en: { preview: 'Media image preview', close: 'Close image preview', previous: 'Previous', next: 'Next', count: (index, total) => `Photo ${index} of ${total}` },
        hi: { preview: 'मीडिया छवि पूर्वावलोकन', close: 'छवि पूर्वावलोकन बंद करें', previous: 'पिछला', next: 'अगला', count: (index, total) => `फोटो ${index} / ${total}` },
        id: { preview: 'Pratinjau gambar media', close: 'Tutup pratinjau gambar', previous: 'Sebelumnya', next: 'Berikutnya', count: (index, total) => `Foto ${index} dari ${total}` }
    };
    const labels = translations[document.documentElement.lang] || translations.en;
    const galleryImages = mediaGallery ? Array.from(mediaGallery.querySelectorAll('.media-image')) : [];
    const lightbox = document.createElement('div');
    lightbox.className = 'media-lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', labels.preview);
    lightbox.innerHTML = '<button class="media-lightbox-close" type="button">&times;</button><img class="media-lightbox-image" alt=""><div class="media-lightbox-navigation"><button class="media-lightbox-previous" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m14 6-6 6 6 6"/></svg><span></span></button><span class="media-lightbox-counter" role="status" aria-live="polite" aria-atomic="true"></span><button class="media-lightbox-next" type="button"><span></span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m10 6 6 6-6 6"/></svg></button></div>';
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('.media-lightbox-image');
    const closeButton = lightbox.querySelector('.media-lightbox-close');
    const navigation = lightbox.querySelector('.media-lightbox-navigation');
    const previousButton = lightbox.querySelector('.media-lightbox-previous');
    const nextButton = lightbox.querySelector('.media-lightbox-next');
    const counter = lightbox.querySelector('.media-lightbox-counter');
    closeButton.setAttribute('aria-label', labels.close);
    previousButton.setAttribute('aria-label', labels.previous);
    nextButton.setAttribute('aria-label', labels.next);
    previousButton.querySelector('span').textContent = labels.previous;
    nextButton.querySelector('span').textContent = labels.next;
    let currentIndex = -1;
    let previouslyFocusedElement = null;
    let previousOverflow = '';
    let touchStart = null;
    const showImage = function(image) {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        counter.textContent = currentIndex >= 0 ? `${currentIndex + 1} / ${galleryImages.length}` : '';
        counter.setAttribute('aria-label', currentIndex >= 0 ? labels.count(currentIndex + 1, galleryImages.length) : '');
    };
    const changeImage = function(direction) {
        if (currentIndex < 0 || galleryImages.length < 2) {
            return;
        }
        currentIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
        showImage(galleryImages[currentIndex]);
    };
    const closeLightbox = function() {
        lightbox.hidden = true;
        document.body.style.overflow = previousOverflow;
        touchStart = null;
        if (previouslyFocusedElement) {
            previouslyFocusedElement.focus();
            previouslyFocusedElement = null;
        }
    };

    closeButton.addEventListener('click', closeLightbox);
    previousButton.addEventListener('click', function() { changeImage(-1); });
    nextButton.addEventListener('click', function() { changeImage(1); });
    lightbox.addEventListener('click', function(event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (lightbox.hidden) {
            return;
        }
        if (event.key === 'Escape') {
            closeLightbox();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            changeImage(event.key === 'ArrowLeft' ? -1 : 1);
        } else if (event.key === 'Tab') {
            const buttons = navigation.hidden ? [closeButton] : [closeButton, previousButton, nextButton];
            const index = buttons.indexOf(document.activeElement);
            event.preventDefault();
            buttons[(index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
        }
    });

    lightbox.addEventListener('touchstart', function(event) {
        touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
    }, { passive: true });
    lightbox.addEventListener('touchend', function(event) {
        if (touchStart && event.changedTouches.length === 1) {
            const deltaX = event.changedTouches[0].clientX - touchStart.x;
            const deltaY = event.changedTouches[0].clientY - touchStart.y;
            if (Math.abs(deltaX) >= 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
                changeImage(deltaX < 0 ? 1 : -1);
            }
        }
        touchStart = null;
    }, { passive: true });
    lightbox.addEventListener('touchcancel', function() { touchStart = null; });

    const openLightbox = function(image) {
        previouslyFocusedElement = document.activeElement;
        previousOverflow = document.body.style.overflow;
        currentIndex = galleryImages.indexOf(image);
        navigation.hidden = currentIndex < 0 || galleryImages.length < 2;
        lightbox.classList.toggle('has-navigation', !navigation.hidden);
        showImage(image);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        closeButton.focus();
    };

    if (mediaGallery) {
        mediaGallery.addEventListener('click', function(event) {
            const image = event.target.closest('.media-image');

            if (image && mediaGallery.contains(image)) {
                openLightbox(image);
            }
        });

        mediaGallery.querySelectorAll('.media-image').forEach(function(image) {
            image.tabIndex = 0;
            image.addEventListener('keydown', function(event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openLightbox(image);
                }
            });
        });
    }

    if (infographicTrigger) {
        infographicTrigger.addEventListener('click', function() {
            openLightbox(infographicTrigger.querySelector('img'));
        });
    }
});
