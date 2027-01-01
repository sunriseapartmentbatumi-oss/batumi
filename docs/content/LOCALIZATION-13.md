# Localization: 13 languages — 2027-01-01

Scope: Polish, English, Russian, Ukrainian, Georgian, Spanish, Turkish, Arabic, German, Hebrew, French, Japanese and Simplified Chinese. FR/JA/ZH include content, navigation, booking/status, seasonal and flight/calendar labels, existing holiday labels, gallery, reviews, insurance, mobile connectivity, international information, exchange UI, error messages, privacy and terms. Existing prices, booking policies, watermark assets, and site header are preserved.

Local smoke checks: 104/104 across 13 locales (content/UI, routes, calendar and offer, visual copy, insurance, travel/currency, gallery/errors, legal). This is a source-level verification; GitHub CI and live preview verification are separate gates.

D159: retain noindex for new languages pending review; translations of legal documents are editorial drafts, not independently reviewed legal text. The existing holiday-country dataset and supported exchange currencies remain unchanged; new country holidays and JPY/CNY rates are not part of this localization. French uses EUR, Japanese and Chinese default to USD. No production merge without approval.

## Release blocker

The existing review-privacy source contains administrator identifying information. Upload of the updated source was blocked by the repository connector. The original blob must stay untouched; the three new retention/controller-label translations are provided separately as a translation-only draft. A maintainer needs to integrate the approved controller configuration safely and narrow the original map's type or extend its entries before enabling the three languages. Until that is resolved, do not mark this PR ready for merge or deploy it. The source-level smoke test was run locally with all translations integrated; it does not demonstrate successful remote CI or a deployed preview.
