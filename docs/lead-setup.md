# Lead setup: Google Form and Sheet

Visitors fill in the form on the Banyanroot site itself. The site's server then sends each enquiry to a Google Form you own,
which writes a row in a Google Sheet and emails you. Visitors never see Google.

## 1. Create the Form (about 10 minutes)

1. In Google Forms, create a form titled "Banyanroot enquiries".
2. Settings: turn **off** "Require sign-in" / "Limit to 1 response". No file-upload questions. No response limit.
3. Add these questions **in this order, with exactly these types**. Titles can be anything; the types and option labels matter.

| Field key | Question type | Required | Notes |
|---|---|---|---|
| `name` | Short answer | no* | |
| `email` | Short answer | no* | |
| `phone` | Short answer | no* | Arrives as `+919876543210` |
| `consultancy` | Short answer | no* | |
| `city` | Short answer | no | |
| `clientCount` | Dropdown | no | Options: `1 to 5`, `6 to 25`, `26 to 50`, `50+` |
| `teamSize` | Dropdown | no | Options: `Just me`, `2 to 5`, `6 to 10`, `11+` |
| `interests` | Checkboxes | no | Options: `Resume upload`, `Pipeline`, `Client portal`, `Compliance`, `Performance`, `Pricing`, `Something else` |
| `message` | Paragraph | no | |
| `consent` | Short answer | no | Arrives as `Yes` |
| `consentText` | Paragraph | no | The exact wording the visitor agreed to, with its version |
| `pageUrl` | Short answer | no | Page address without any query string |
| `utmSource`, `utmMedium`, `utmCampaign` | Short answer | no | Empty unless the visitor came from a tagged link |
| `submittedAt` | Short answer | no | IST, for example `03 Dec 2026, 3:04 pm IST` |

\* The site already insists on these. Leave them optional in Google so a Google-side rule can never reject a valid enquiry.
Dropdown and checkbox labels must match **exactly** (they are the strings in `src/lib/lead-schema.ts`), otherwise Google drops the answer.

4. Responses tab: **Link to Sheets** (create a new spreadsheet), then the three-dot menu: **Get email notifications for new responses**.

## 2. Find the ids

1. Form menu (three dots) > **Get pre-filled link**. Type any text into every question (tick every checkbox, pick any dropdown value). Click **Get link**, then copy it.
2. The link looks like `https://docs.google.com/forms/d/e/1FAIpQLSe.../viewform?usp=pp_url&entry.111=...&entry.222=...`
   - The part after `/d/e/` and before `/viewform` is `GOOGLE_FORM_ID`.
   - Each `entry.NNN` is a question id. Questions appear in the order you created them.
3. Build `GOOGLE_FORM_ENTRIES` as one line of JSON (the bare number or `entry.NNN` both work):

```json
{"name":"entry.111111111","email":"entry.222222222","phone":"entry.333333333","consultancy":"entry.444444444","city":"entry.555555555","clientCount":"entry.666666666","teamSize":"entry.777777777","interests":"entry.888888888","message":"entry.999999999","consent":"entry.101010101","consentText":"entry.121212121","pageUrl":"entry.131313131","utmSource":"entry.141414141","utmMedium":"entry.151515151","utmCampaign":"entry.161616161","submittedAt":"entry.171717171"}
```

A field you leave out is simply not sent.

## 3. Set them on Vercel

Project > Settings > Environment Variables: add `GOOGLE_FORM_ID` and `GOOGLE_FORM_ENTRIES` (Production and Preview), then redeploy.
Do not put them in a `NEXT_PUBLIC_` variable.

## 4. Test (this is task W27: only you can confirm it)

1. Open the **Preview** deployment, submit the form with a name like "Test Ignore".
2. Check: a new row in the Sheet, with every column filled, and the notification email in your inbox.
3. Delete the test row. Then repeat once on Production after you approve the go-live.

## If something goes wrong

- **No row appears, visitor sees the fallback panel:** the server log has a `[lead-fallback]` line (Vercel > Logs). It holds the visitor's contact details and answers, but not the free-text message, so contact them from that.
- **The row appears but a column is empty:** that question's id is wrong, or a dropdown or checkbox label differs from the table above.
- **After you edit the Form** (add, delete or re-create a question) its ids can change. Repeat step 2 and update `GOOGLE_FORM_ENTRIES`.

## Be aware

- Posting to a Form's `formResponse` address is a widely used but **unofficial** method. Google may change it, and it fails quietly. That is why the site has the fallback and why you should test after any Form edit.
- The site rate-limits to 5 enquiries per hour per address in server memory. On serverless hosting this is a speed bump, not a hard limit. The hidden trap field and the 3-second check do the rest.
- Responses hold personal data. Keep the Sheet private, share it only with people who need it, and delete enquiries you no longer need (the privacy page says 12 months; confirm that is what you will do).
- To also send leads somewhere else (a CRM, email), add a second destination inside `sendLead()` in `src/lib/send-lead.ts`. Nothing else changes.
