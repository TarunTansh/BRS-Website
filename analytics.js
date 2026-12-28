(() => {
    'use strict';

    const measurementId = 'G-8FQNEKGXCZ';
    const productionHosts = ['bharatrojgarsewa.com', 'www.bharatrojgarsewa.com'];

    if (!productionHosts.includes(window.location.hostname)
        || window.location.protocol !== 'https:'
        || window.self !== window.top
        || navigator.globalPrivacyControl === true
        || navigator.doNotTrack === '1'
        || window.doNotTrack === '1'
        || window.brsAnalyticsInitialized) {
        return;
    }

    window.brsAnalyticsInitialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };

    const pagePath = window.location.pathname;
    const pageLocation = window.location.origin + pagePath;
    const pageReferrer = document.referrer ? new URL(document.referrer).origin : '';
    const campaignSources = ['whatsapp', 'facebook', 'instagram', 'linkedin', 'telegram', 'email', 'qr', 'google'];
    const campaignMediums = ['social', 'email', 'referral', 'organic', 'cpc', 'qr', 'offline'];
    const searchParams = new URLSearchParams(window.location.search);
    const campaignSource = searchParams.get('utm_source');
    const campaignMedium = searchParams.get('utm_medium');
    const config = {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation,
        page_referrer: pageReferrer,
        cookie_flags: 'SameSite=Lax;Secure'
    };

    if (campaignSources.includes(campaignSource)) {
        config.campaign_source = campaignSource;
        config.campaign_name = pagePath;
        if (campaignMediums.includes(campaignMedium)) {
            config.campaign_medium = campaignMedium;
        }
    }

    window.gtag('js', new Date());
    window.gtag('config', measurementId, config);
    window.gtag('event', 'page_view', {
        send_to: measurementId,
        page_location: pageLocation,
        page_referrer: pageReferrer,
        page_title: document.title
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    tag.addEventListener('error', () => {
        console.error('BRS analytics: the Google Analytics tag could not be loaded.');
    });
    document.head.appendChild(tag);

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }
        const link = event.target.closest('a[href]');
        if (!link) {
            return;
        }

        const params = { send_to: measurementId, page_path: pagePath };
        if (link.protocol === 'tel:') {
            window.gtag('event', 'contact_click', { ...params, contact_method: 'phone' });
        } else if (link.protocol === 'mailto:') {
            window.gtag('event', 'contact_click', { ...params, contact_method: 'email' });
        } else if (['https:', 'http:'].includes(link.protocol)) {
            if (link.hostname === 'wa.me' || link.hostname === 'api.whatsapp.com') {
                window.gtag('event', 'contact_click', { ...params, contact_method: 'whatsapp' });
            } else if (link.hostname === 'maps.app.goo.gl'
                || link.hostname === 'maps.google.com'
                || (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps'))) {
                window.gtag('event', 'map_click', params);
            }
        }
    });
})();
