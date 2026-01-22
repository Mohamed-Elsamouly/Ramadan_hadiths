window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  let player = GetPlayer();

async function fetchHijriDate() {
  try {
    const now = new Date();
    const day   = now.getDate().toString().padStart(2, "0");
    const month = (now.getMonth()+1).toString().padStart(2, "0");
    const year  = now.getFullYear();

    // ⚡ API لتحويل التاريخ الميلادي الحالي إلى هجري
    const url = `https://api.aladhan.com/v1/gToH?date=${day}-${month}-${year}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.code === 200) {
      const hijriDay   = parseInt(data.data.hijri.day);
      const hijriMonth = parseInt(data.data.hijri.month.number);

      console.log("Hijri date from API:", hijriDay, "/", hijriMonth);

      // ===== إذا كان الشهر رمضان (9) =====
      if (hijriMonth === 9) {
        player.SetVar("day", hijriDay);
      } else {
        player.SetVar("day", 0); // خارج رمضان
      }
    }
  } catch (err) {
    console.error("Error fetching Hijri date:", err);
  }
}

// اتّصل بالـ API عند بداية التحميل
fetchHijriDate();

// خيار: تحديث كل 6 ساعات
setInterval(fetchHijriDate, 6 * 60 * 60 * 1000);

}

};
