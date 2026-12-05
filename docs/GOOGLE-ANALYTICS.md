# Google Analytics 4 setup

## Create the property

1. Open https://analytics.google.com/ and choose **Admin → Create → Account** if needed, then **Create → Property**.
2. Name the property **SwapThisFace**, choose the reporting timezone (Pakistan if preferred) and USD as the reporting currency.
3. Create a **Web** data stream for `https://swapthisface.com`.
4. Turn **Enhanced measurement OFF** for this stream. This app sends its own page views. Automatic history tracking duplicates page views, and automatic downloads/outbound-click/form tracking can include private URLs or fields.
5. Keep Google Signals, user-provided data collection and advertising personalization disabled. Do not add a second tag through Cloudflare, Google Tag Manager or another service.
6. Copy the **Measurement ID**, starting with `G-`.

## Enable on Railway

The configured default is **`G-6ZDFN6Z4QJ`**. On the **web** service, keep `APP_ENV=production`. You can explicitly set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-6ZDFN6Z4QJ` to override the default; an empty value disables analytics. Redeploy/rebuild: this public variable is included in the built pages. No API secret is needed. The Dockerfile declares the build argument. The worker does not need this setting.

## Traffic reports

This integration sends page views only. Use GA4 for visitors, sessions, traffic sources, countries, devices and popular pages. Use the date selector for monthly pageviews or comparisons with the previous month. Look under **Reports → Acquisition → Traffic acquisition** for where visitors come from, and **Engagement → Pages and screens** for pages and views (report navigation can vary by property setup).

Page locations contain sanitized paths, with query strings removed. External referrers are reduced to their origin. UTM/query-based campaign attribution is not included. Enhanced measurement must be off to avoid duplicate page views and automatic form/download tracking.

Analytics starts only after consent. Before that no Google script is loaded. The on-page **Analytics preferences** button lets visitors change their choice. Admin/API pages do not load the tag. Visitors declining analytics or using ad blockers will not be counted.

## Verify

1. Open an incognito production visit. Confirm no `googletagmanager.com` script or Analytics collect requests before consent.
2. Decline analytics; navigate to another page and confirm no Analytics requests.
3. Open Analytics preferences and accept. Check **Realtime** in GA4, then navigate between public pages. Expect one `page_view` per navigation (Enhanced measurement must be off).
4. Inspect event payloads: no query strings, photo URLs, filenames, emails or identifiers.
5. Withdraw consent, then confirm Analytics cookies and collection stop after reload.

Documentation:
- https://support.google.com/analytics/answer/9539598
- https://developers.google.com/analytics/devguides/collection/ga4/views
- https://developers.google.com/tag-platform/security/guides/consent
