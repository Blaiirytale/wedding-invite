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

### Wedding Scripture

<small>English uses the public-domain [World English Bible (WEB)](https://ebible.org/engwebp/). Traditional Chinese uses the public-domain [Chinese Union Version (新標點和合本，繁體)](https://ebible.org/find/details.php?id=cmn-cu89t).</small>

Edit `verses.main` for the full-screen passage after the cover. Use `\n` to mark the lines or phrases that fade in one at a time. Edit the entries in `verses.sections` for `invitation`, `story` and `closing`. Set `verses.show` to `false` to hide the Scripture and blessing and restore the original invitation quote. Set `verses.blessing` to `""` to hide just the blessing.

| Reference | English | 繁體中文 |
| --- | --- | --- |
| Ruth 1:16 · 路得記 1:16 | Ruth said, “Don’t urge me to leave you, and to return from following you, for where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God. | 路得說：「不要催我回去不跟隨你。你往哪裏去，我也往那裏去；你在哪裏住宿，我也在那裏住宿；你的國就是我的國，你的上帝就是我的上帝。 |
| Song of Songs 8:7 · 雅歌 8:7 | Many waters can’t quench love, neither can floods drown it. If a man would give all the wealth of his house for love, he would be utterly scorned. | 愛情，眾水不能熄滅，大水也不能淹沒。若有人拿家中所有的財寶要換愛情，就全被藐視。 |
| 1 John 4:19 · 約翰一書 4:19 | We love him, because he first loved us. | 我們愛，因為上帝先愛我們。 |
| Mark 10:9 · 馬可福音 10:9 | What therefore God has joined together, let no man separate.” | 所以，上帝配合的，人不可分開。」 |
| Ephesians 4:2-3 · 以弗所書 4:2-3 | with all lowliness and humility, with patience, bearing with one another in love, being eager to keep the unity of the Spirit in the bond of peace. | 凡事謙虛、溫柔、忍耐，用愛心互相寬容，用和平彼此聯絡，竭力保守聖靈所賜合而為一的心。 |
| Romans 12:10 · 羅馬書 12:10 | In love of the brothers be tenderly affectionate to one another; in honor prefer one another, | 愛弟兄，要彼此親熱；恭敬人，要彼此推讓。 |
| [Proverbs 18:22](https://www.biblegateway.com/passage/?search=Proverbs+18%3A22&version=WEB) · 箴言 18:22 | Whoever finds a wife finds a good thing, and obtains favor of Yahweh. | 得着賢妻的，是得着好處，也是蒙了耶和華的恩惠。 |
| 1 John 4:12 · 約翰一書 4:12 | No one has seen God at any time. If we love one another, God remains in us, and his love has been perfected in us. | 從來沒有人見過上帝，我們若彼此相愛，上帝就住在我們裏面，愛他的心在我們裏面得以完全了。 |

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
