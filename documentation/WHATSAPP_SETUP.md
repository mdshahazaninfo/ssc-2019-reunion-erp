# WhatsApp Cloud API Setup

Set secret values only in Apps Script Properties.

Template parameter order:

- `registration_received`: Full name, Registration ID, Payment status, Status link
- `payment_approved`: Full name, Registration ID, Pass link, Event date, Venue
- `payment_rejected`: Full name, Registration ID, Rejection reason
- `checkin_success`: Full name, Registration ID, Check-in time

Create approved Meta templates with parameters in exactly this order. Do not commit the access token to GitHub.
