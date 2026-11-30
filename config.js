/* Edit this file to personalize the invitation. Image paths are relative to index.html. */
const CONFIG = {
  defaultLang: "en",
  groom: { en: "Daniel Wang", zh: "王大明" },
  bride: { en: "Sarah Lin", zh: "林小雨" },
  coverNames: { en: ["Daniel", "Sarah"], zh: ["王大明", "林小雨"] },
  groomParents: { en: "Mr. & Mrs. Wang", zh: "王先生 王太太" },
  brideParents: { en: "Mr. & Mrs. Lin", zh: "林先生 林太太" },
  monogram: "D & S",
  inviteLine: {
    en: "Together with their families, request the honour of your presence at their wedding",
    zh: "誠摯邀請您蒞臨我們的婚禮，見證我們的幸福時刻"
  },
  quote: {
    en: "Whatever our souls are made of, his and mine are the same.",
    zh: "無論我們的靈魂是什麼做的，他的和我的是一樣的。"
  },

  weddingDateISO: "2027-03-20T11:30:00+08:00",
  durationMinutes: 180,
  // Leave blank to format the date automatically in both languages.
  formalDate: null,
  schedule: [
    { time: "11:00", title: { en: "Guest Arrival", zh: "賓客入場" } },
    { time: "11:30", title: { en: "Ceremony", zh: "證婚儀式" } },
    { time: "12:30", title: { en: "Wedding Banquet", zh: "喜宴" } },
    { time: "14:30", title: { en: "Farewell", zh: "送客" } }
  ],
  venue: {
    name: { en: "Regent Taipei, Grand Ballroom", zh: "台北晶華酒店 宴會廳" },
    address: { en: "No. 3, Ln. 39, Sec. 2, Zhongshan N. Rd., Taipei", zh: "台北市中山區中山北路二段39巷3號" },
    mapLink: "https://www.google.com/maps/search/?api=1&query=Regent+Taipei",
    mapEmbed: "",
    parking: { en: "Guest parking on B4 and B5", zh: "B4、B5 設有賓客停車場" }
  },

  coverPhoto: "images/cover.jpg",
  coverAlt: { en: "Daniel and Sarah together on a misty shore", zh: "王大明與林小雨在薄霧籠罩的海邊相依而立" },
  closingPhoto: "images/gallery/06.jpg",
  closingAlt: { en: "The couple embraces on a quiet beach", zh: "兩人在寧靜的沙灘上相擁" },
  gallery: [
    { photo: "images/gallery/01.jpg", alt: { en: "The couple walking hand in hand along the shore", zh: "兩人在岸邊牽手散步" } },
    { photo: "images/gallery/02.jpg", alt: { en: "An ivory and pale blue bridal bouquet", zh: "象牙白與淡藍色的新娘捧花" } },
    { photo: "images/gallery/03.jpg", alt: { en: "The bride looks back as the sea breeze lifts her veil", zh: "海風吹起新娘的頭紗，她回首望向鏡頭" } },
    { photo: "images/gallery/04.jpg", alt: { en: "Sea foam washes over the sand", zh: "海浪的白沫漫過沙灘" } },
    { photo: "images/gallery/05.jpg", alt: { en: "Wedding rings in a cream ring box", zh: "奶油色戒指盒裡的婚戒" } },
    { photo: "images/gallery/06.jpg", alt: { en: "The couple embraces on a quiet beach", zh: "兩人在寧靜的沙灘上相擁" } }
  ],
  story: [
    { date: "2019", photo: "images/story/met.jpg",
      alt: { en: "A sunlit café by the sea", zh: "灑滿陽光的海邊咖啡館" },
      title: { en: "First Meeting", zh: "初次相遇" },
      text: { en: "We met in a small café by the sea.", zh: "我們在海邊的小咖啡館相遇。" } },
    { date: "2021", photo: "images/story/date.jpg",
      alt: { en: "A road overlooking the coast", zh: "俯瞰海岸的公路" },
      title: { en: "First Trip", zh: "第一次旅行" },
      text: { en: "We followed the coast with no particular destination, stopping wherever we could see the water.", zh: "我們沿著海岸漫遊，沒有特定目的地，只在看得見海的地方停留。" } },
    { date: "2026", photo: "images/story/proposal.jpg",
      alt: { en: "An engagement ring by the water at twilight", zh: "暮色下海邊的訂婚戒指" },
      title: { en: "The Proposal", zh: "求婚" },
      text: { en: "At dusk we went back to the shore. By the time the light faded, we were engaged.", zh: "黃昏時我們回到海邊。在天色暗下以前，我們訂婚了。" } }
  ],

  dressCode: {
    text: { en: "Semi-formal. Soft blues, whites and neutrals are welcome.", zh: "半正式服裝，歡迎淡藍、白色與大地色系。" },
    colors: ["#AFC4D6", "#E9EEF2", "#D8CBB8", "#FFFFFF"],
    colorNames: [{ en: "Soft blue", zh: "淡藍" }, { en: "Mist", zh: "霧灰" }, { en: "Sand", zh: "沙色" }, { en: "White", zh: "白色" }]
  },
  faq: [
    { q: { en: "Can I bring my children?", zh: "可以帶小孩嗎？" },
      a: { en: "Yes, children are welcome.", zh: "歡迎攜帶小朋友。" } },
    { q: { en: "Is there parking?", zh: "有停車位嗎？" },
      a: { en: "Yes, guest parking is available on B4 and B5.", zh: "有，B4、B5 設有賓客停車場。" } }
  ],
  gift: {
    show: true,
    note: { en: "Your presence is the greatest gift. If you wish to send a gift:", zh: "您的到來是我們最好的禮物。如想致贈禮金：" },
    accounts: [
      { label: { en: "Groom", zh: "新郎" }, bank: { en: "Bank name (code)", zh: "銀行名稱（代碼）" }, name: { en: "Account holder", zh: "戶名" }, number: "000-000-000000", qr: "" },
      { label: { en: "Bride", zh: "新娘" }, bank: { en: "Bank name (code)", zh: "銀行名稱（代碼）" }, name: { en: "Account holder", zh: "戶名" }, number: "000-000-000000", qr: "" }
    ]
  },
  rsvp: {
    deadline: { en: "Kindly reply by 20 February 2027", zh: "請於 2027 年 2 月 20 日前回覆" },
    endpoint: "",
    fallbackLink: "mailto:rsvp@example.com",
    askMeal: true,
    mealOptions: [{ en: "Regular", zh: "葷食" }, { en: "Vegetarian", zh: "素食" }],
    maxGuests: 4
  },
  closing: { en: "We look forward to celebrating with you.", zh: "期待與您共享這份喜悅。" },
  music: "audio/music.mp3",

  metadata: {
    title: { en: "Daniel & Sarah — Wedding Invitation", zh: "王大明與林小雨的婚禮邀請" },
    description: { en: "Join Daniel and Sarah in Taipei on 20 March 2027 to celebrate their wedding.", zh: "誠摯邀請您於 2027 年 3 月 20 日蒞臨台北，與王大明及林小雨共度婚禮。" },
    image: "images/og.jpg",
    imageAlt: { en: "Daniel and Sarah on the shore", zh: "王大明與林小雨在海邊" },
    url: "" // Once hosted, set to the full public invitation URL, including its trailing slash.
  },

  // Reusable interface copy. Both languages may be edited here as well.
  ui: {
    skip: { en: "Skip to invitation", zh: "跳至婚禮邀請" },
    language: { en: "Language", zh: "語言" },
    wedding: { en: "The Wedding of", zh: "婚禮邀請" },
    open: { en: "Tap the envelope to open", zh: "輕觸信封開啟" },
    browse: { en: "Explore the invitation", zh: "瀏覽婚禮邀請" },
    invitation: { en: "The Invitation", zh: "婚禮邀請" },
    countdown: { en: "Until We Say I Do", zh: "距離婚禮還有" },
    days: { en: "Days", zh: "天" },
    hours: { en: "Hours", zh: "小時" },
    minutes: { en: "Minutes", zh: "分鐘" },
    seconds: { en: "Seconds", zh: "秒" },
    calendar: { en: "Add to Calendar", zh: "加入行事曆" },
    calendarTitle: { en: "Wedding of {couple}", zh: "{couple} 的婚禮" },
    gallery: { en: "By the Sea", zh: "海邊留影" },
    openPhoto: { en: "Open photo {n}", zh: "開啟第 {n} 張相片" },
    photoCount: { en: "{n} / {total}", zh: "{n}／{total}" },
    photoUnavailable: { en: "This photo is unavailable.", zh: "無法載入此相片。" },
    close: { en: "Close gallery", zh: "關閉相簿" },
    previous: { en: "Previous photo", zh: "上一張相片" },
    next: { en: "Next photo", zh: "下一張相片" },
    story: { en: "Our Story", zh: "我們的故事" },
    details: { en: "Schedule & Venue", zh: "婚禮流程與地點" },
    schedule: { en: "Order of the Day", zh: "婚禮流程" },
    venue: { en: "The Venue", zh: "婚禮地點" },
    maps: { en: "Open in Maps", zh: "開啟地圖" },
    dress: { en: "Dress Code", zh: "服裝建議" },
    faq: { en: "Frequently Asked Questions", zh: "常見問題" },
    gift: { en: "Wedding Gifts", zh: "婚禮賀禮" },
    copy: { en: "Copy", zh: "複製" },
    copied: { en: "Copied", zh: "已複製" },
    copyError: { en: "Select the account number to copy it.", zh: "請選取帳號後複製。" },
    qr: { en: "Payment QR code for {label}", zh: "{label}的付款 QR 碼" },
    rsvp: { en: "Kindly Reply", zh: "敬請回覆" },
    fallback: { en: "Reply to the Invitation", zh: "回覆婚禮邀請" },
    rsvpUnavailable: { en: "Online replies are currently unavailable.", zh: "目前暫無法線上回覆。" },
    name: { en: "Full name", zh: "姓名" },
    attending: { en: "Will you attend?", zh: "您是否出席？" },
    accepts: { en: "Joyfully accept", zh: "欣然出席" },
    declines: { en: "Regretfully decline", zh: "遺憾無法出席" },
    guests: { en: "Guests, including you", zh: "出席人數（含您本人）" },
    meal: { en: "Meal preference", zh: "餐點偏好" },
    choose: { en: "Please select", zh: "請選擇" },
    message: { en: "Message to the couple", zh: "給新人的話" },
    optional: { en: "Optional", zh: "選填" },
    send: { en: "Send RSVP", zh: "送出回覆" },
    sending: { en: "Sending…", zh: "傳送中…" },
    invalid: { en: "Please complete this field.", zh: "請填寫此欄位。" },
    success: { en: "Thank you. Your reply has been received.", zh: "謝謝您，我們已收到您的回覆。" },
    failure: { en: "We couldn’t confirm your reply. Please try again or use the reply link below.", zh: "目前無法確認是否收到您的回覆，請再試一次或使用下方連結。" },
    failureNoLink: { en: "We couldn’t confirm your reply. Please try again.", zh: "目前無法確認是否收到您的回覆，請再試一次。" },
    play: { en: "Play background music", zh: "播放背景音樂" },
    pause: { en: "Pause background music", zh: "暫停背景音樂" },
    top: { en: "Back to the cover", zh: "返回封面" },
    noscript: { en: "Please enable JavaScript to open the invitation.", zh: "請啟用 JavaScript 以開啟婚禮邀請。" }
  }
};
