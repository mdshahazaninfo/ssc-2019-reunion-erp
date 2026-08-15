# Fix Notes

This corrected package is flattened for the repository root.

Fixes applied:
- `.github/workflows/deploy-pages.yml` is at repository root.
- GitHub Pages deploys `./docs`.
- Public GitHub Pages URL set to `https://mdshahazaninfo.github.io/ssc-2019-reunion-erp`.
- Email sending uses `MailApp`, matching the explicit `script.send_mail` scope.
- WhatsApp queue remains disabled until `WHATSAPP_ENABLED=TRUE`.
- Registration ID generation uses `LockService`.
- `installTriggers()` installs notification processing and daily backup.

Still required before production:
- Set Apps Script `/exec` URL in `docs/assets/js/config.js`.
- Set Google OAuth Web Client ID in `docs/assets/js/config.js` and Apps Script property `GOOGLE_CLIENT_ID`.
- Run `setupProject()` and `installTriggers()`.
- Replace placeholder event data and media.
- Configure WhatsApp Cloud API, then change `WHATSAPP_ENABLED` to `TRUE` in `01_Settings`.
