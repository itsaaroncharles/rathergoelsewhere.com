// Where every "Get Elsewhere" on these pages goes (window.APP_LINK): TestFlight until the app is on the App Store, then
// the App Store by itself, the day it's released. It asks Apple whether the app is out; if that can't be asked,
// TestFlight's page still works.
window.APP_LINK = "https://testflight.apple.com/join/JFg8dgH1";
fetch("https://itunes.apple.com/lookup?id=6826830207")
  .then((res) => res.json())
  .then((found) => {
    if (!found.resultCount) return;
    const before = window.APP_LINK;
    window.APP_LINK = "https://apps.apple.com/app/id6826830207";
    document.querySelectorAll("a").forEach((a) => { if (a.href === before) a.href = window.APP_LINK; });
  })
  .catch(() => {});
