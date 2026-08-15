# SSC Batch 2019 Reunion ERP

GitHub Pages frontend + Google Apps Script backend + Google Sheets database + Google Drive storage.

## Included

- Public registration without login
- Profile photo and payment screenshot upload
- Unique registration ID
- Registration status check
- Digital ID card and secure QR pass
- Committee read-only dashboard
- Admin edit, approve, reject, delete and restore
- Super Admin role and settings control
- Attendance QR scanner
- Email notification queue
- WhatsApp Cloud API template notifications
- Activity log and CSV export
- Automatic Sheet and Drive setup
- GitHub Pages workflow
- Banner/poster/logo placeholders

## Quick Setup

1. Create a standalone Google Apps Script project.
2. Copy every file from `apps-script/` into the Apps Script project.
3. Run `setupProject()` once and grant permissions.
4. Run `installTriggers()` once.
5. Create a Google OAuth Web Client ID.
6. Set properties from Apps Script editor:

```javascript
setProjectProperty('GOOGLE_CLIENT_ID', 'YOUR_CLIENT_ID.apps.googleusercontent.com');
setProjectProperty('PUBLIC_SITE_URL', 'https://mdshahazaninfo.github.io/ssc-2019-reunion-erp');
```

7. Deploy Apps Script as Web App: Execute as **Me**, access **Anyone**.
8. Copy the `/exec` URL into `docs/assets/js/config.js`.
9. Put the same Google Client ID in `docs/assets/js/config.js`.
10. Upload this project to GitHub and enable Pages through GitHub Actions.

## Roles

- `SUPER_ADMIN`
- `ADMIN`
- `FINANCE_ADMIN`
- `ATTENDANCE_OPERATOR`
- `COMMITTEE_VIEWER`
- `REPORT_VIEWER`

Committee users can view data only. Admin and Super Admin can modify data. Finance Admin can approve/reject payments. Attendance Operator can scan QR passes.

## Email

Email is sent from the Google account that owns and deploys the Apps Script Web App. Use a dedicated account such as `ssc2019.reunion@gmail.com`.

## WhatsApp

Configure these Apps Script properties. Never put tokens in GitHub:

```javascript
setProjectProperty('WA_GRAPH_VERSION', 'YOUR_SUPPORTED_GRAPH_VERSION');
setProjectProperty('WA_PHONE_NUMBER_ID', 'YOUR_PHONE_NUMBER_ID');
setProjectProperty('WA_ACCESS_TOKEN', 'YOUR_PERMANENT_ACCESS_TOKEN');
setProjectProperty('WA_LANGUAGE_CODE', 'bn');
setProjectProperty('WA_TEMPLATE_REGISTRATION_RECEIVED', 'registration_received');
setProjectProperty('WA_TEMPLATE_PAYMENT_APPROVED', 'payment_approved');
setProjectProperty('WA_TEMPLATE_PAYMENT_REJECTED', 'payment_rejected');
setProjectProperty('WA_TEMPLATE_CHECKIN_SUCCESS', 'checkin_success');
```

## Branding

Replace placeholder files under `docs/assets/images/`. Sizes and placement are documented in `documentation/BRANDING_AND_POSTERS.md`.

## Local Preview

```bash
cd docs
python -m http.server 8000
```

Open `http://localhost:8000`.
