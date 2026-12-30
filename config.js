// 運営設定。回答は非公開の Google フォームで一元管理。
const registrationForm = "https://docs.google.com/forms/d/e/1FAIpQLSeqjefOHJdDg7QA0_SOriH2LhLUM8W3ghX-2UJgbrY_WdyRrw/viewform";
window.CITRAS = {
  modelFormUrl: registrationForm,
  creatorFormUrl: registrationForm,
  contactUrl: registrationForm,
  listings: [
    // 本人の公開同意を得たものだけ追加。架空の実績を掲載しない。
    // { role: "model", name: "活動名", area: "東京", genre: "モード", description: "撮影希望内容", contact: "https://www.instagram.com/..." }
  ]
};
