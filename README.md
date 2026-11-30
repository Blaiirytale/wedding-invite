# Wedding Invitation

A static, bilingual wedding invitation for GitHub Pages. Open `index.html` directly in a browser. The site uses plain HTML, CSS and JavaScript, with Google Fonts for typography.

## 1. Replace the sample photos

- Replace `images/cover.jpg` with a landscape photo that also crops well vertically. The default composition leaves space on the left for names on desktop.
- Add any number of photos to `images/gallery/` and list them in `CONFIG.gallery`. Use `{ photo, alt: { en, zh } }` for descriptive alternative text. A plain path also works.
- Add story photos to `images/story/` and update each entry’s `photo` and `alt`. Set `closingPhoto` and `closingAlt` for the final image.
- Replace `images/og.jpg` with a share image, ideally 1200 × 630 pixels.
- Add optional payment QR images to `images/qr/` and enter their paths under `gift.accounts`. Leave `qr` empty for accounts without a code. A fresh GitHub checkout may need this folder recreated because Git skips empty folders.

The sample photographs were generated with ImageGen for this template. The sample MP3 is an original synthesized piano loop. Replace the sample account numbers and RSVP email before sharing.

## 2. Personalize config.js

Edit names, optional short `coverNames`, parents’ names, monogram and both languages of each text field. Set `defaultLang` to `en` or `zh`. Set `weddingDateISO` with the wedding venue’s UTC offset, for example `2027-03-20T11:30:00+08:00`. The date on the invitation follows the local date in this string, while the countdown and calendar event use the exact time. Set `durationMinutes` for the calendar event and optionally supply `formalDate` to override the generated date wording.

Update the schedule, venue, Google Maps link, dress code, story, FAQ, gift details and RSVP deadline. Use a Google Maps embed URL in `mapEmbed` if you want an inline map. Set `gift.show` to `false` to hide gift details, or use empty arrays to hide the gallery, timeline or FAQ. Set `music` to an audio file path to enable the optional soundtrack or to an empty string to hide the control. The first envelope tap can start playback, and guests can pause it from the top bar.

### Update the link preview

Messaging apps often read the original HTML, so the share tags in `index.html` are a snapshot generated from `config.js`. Set `metadata.title`, `description`, `image`, `imageAlt` and `url` in `config.js`. For `url`, use your full public invitation URL, including a trailing slash when it is a directory, such as `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

1. Open `index.html` in your browser and open its developer console.
2. Run `console.log(Wedding.shareMetadata())`.
3. Copy the resulting HTML between the `SHARE METADATA START` and `SHARE METADATA END` comments in `index.html`. The export uses the default language and creates an absolute image URL from your public address.
4. Refresh this snapshot whenever you change the share text, default language or public URL. After deployment, open the public image URL and test the shared link in the apps you plan to use. Existing chats may retain a cached preview.

## 3. Connect RSVP to Google Sheets

1. Create a Google Sheet and select a blank tab for the replies. Keep the sheet private.
2. Open **Extensions → Apps Script**, paste the contents of `google-apps-script/rsvp.gs` and save. Choose `setup` from the function selector, click **Run** and authorize it. This records the selected tab and creates the seven column headers.
3. Select **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Select **Deploy** and copy the URL ending in `/exec`.
4. Paste that URL into `rsvp.endpoint` in `config.js`. If you edit the script later, deploy a new version of the same deployment to keep the URL.
5. After hosting, submit a test reply in a signed-out browser and confirm the row lands in the intended tab. The form displays success after it receives `{ "ok": true }`. Attending values are stored as `yes` or `no` and guest count includes the respondent. The meal column records the selected preference in the guest’s display language.

With an empty endpoint, the invitation displays `rsvp.fallbackLink` instead of the form. Use a real mailto, LINE or Google Form link. The same link is offered if a form submission cannot be confirmed.

[Google Apps Script web app deployment](https://developers.google.com/apps-script/guides/web)

## 4. Test locally

Double-click `index.html` to preview it. Test both languages, the envelope, the gallery, the calendar download and the RSVP link. For a local HTTP preview, run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000/`.

## 5. Publish to GitHub Pages

1. Create a new public GitHub repository. Upload the contents of `wedding-invite/` so `index.html` and `config.js` sit at the repository root.
2. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then **Save**.
3. After deployment finishes, open the URL shown in **Settings → Pages**. Test a reply and share the resulting invitation link.

[GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
