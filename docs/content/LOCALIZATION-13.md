# Localization: 13 languages — 2027-01-01

Scope: Polish, English, Russian, Ukrainian, Georgian, Spanish, Turkish, Arabic, German, Hebrew, French, Japanese and Simplified Chinese. FR/JA/ZH include content, navigation, booking/status, seasonal and flight/calendar labels, existing holiday labels, gallery, reviews, insurance, mobile connectivity, international information, exchange UI, error messages, privacy and terms. Existing prices, booking policies, watermark assets, and site header are preserved.

Local smoke checks: 104/104 across 13 locales (content/UI, routes, calendar and offer, visual copy, insurance, travel/currency, gallery/errors, legal). This is a source-level verification; GitHub CI and live preview verification are separate gates.

D159: retain noindex for new languages pending review; translations of legal documents are editorial drafts, not independently reviewed legal text. Extended the holiday-country dataset and exchange currencies per Robert's follow-up on 2027-01-01. French uses EUR, Japanese defaults to JPY and Chinese to CNY. No production merge without approval.

## Release blocker

The existing review-privacy source contains administrator identifying information. Upload of the updated source was blocked by the repository connector. The original blob must stay untouched; the three new retention/controller-label translations are provided separately as a translation-only draft. A maintainer needs to integrate the approved controller configuration safely and narrow the original map's type or extend its entries before enabling the three languages. Until that is resolved, do not mark this PR ready for merge or deploy it. The source-level smoke test was run locally with all translations integrated; it does not demonstrate successful remote CI or a deployed preview.

## 2027-01-01 — Calendar and exchange extension (Robert)

* FR: 11 national dates and 8 selected regional/overseas dates, based on the French government 2027 calendar: https://www.service-public.gouv.fr/particuliers/actualites/A19019 .
* JP: 16 national holidays plus 22 March substitute holiday, based on the Japanese Cabinet Office: https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html .
* CN (mainland): 29 calendar days covering the seven official holiday periods in State Council notice 国办发明电〔2026〕10号 (published 2026-11-05): https://www.forestry.gov.cn/lyj/1/szxx/20261105/695102.html . Make-up workdays (Jan 31, Feb 14, May 8, Sep 26, Oct 9) are not marked as holidays. No extrapolation into 2028.
* 14 holiday country filters; labels and qualifications in all 13 locales. Calendar does not change availability.
* 12 exchange currencies: add JPY/CNY with country flags, localized display names and calculator support. Official NBG API returned rates effective 2027-01-01 (100 JPY = 1.5897 GEL; 10 CNY = 3.8761 GEL). Normalize rate/quantity, do not hardcode rates or imply a physical exchange office offers the currencies. https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json/
* Added regression tests for new dates, counts and conversion directions; local source-level smoke test passed 104/104 across 13 locales, 229 calendar entries total. Full CI/live staging still gated by privacy integration. Konrad notified by email on 2027-01-01.
