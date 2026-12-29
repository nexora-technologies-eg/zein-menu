/* مطعم زين: بيانات المنيو
   تمت المراجعة والتصحيح مقابل صور المنيو المطبوع.
   البيتزا: صغير/وسط/كبير، المكرونات: صغير/كبير،
   وباقي الأقسام سعر واحد لكل صنف. */
const MENU_DATA = {
  "restaurant": {
    "name": "مطعم زين",
    "slogan": "زين الطعم زين اللمة",
    "delivery": "خدمة توصيل ٢٤ ساعة",
    "whatsapp": "201070823703",
    "phones": [
      "01070823703",
      "01133684282"
    ],
    "ordering": true,
    "isOpen": true,
    "closedMessage": "المطعم مغلق حالياً — نسعد باستقبال طلباتكم عند فتح الفرع",
    "showInstallBtn": true,
    "noticeEnabled": true,
    "notice": "",
    "address": "",
    "hours": "",
    "allowDelivery": true,
    "allowPickup": true,
    "deliveryFee": 0,
    "minOrder": 0,
    "social": {
      "facebook": "",
      "instagram": "",
      "tiktok": "",
      "maps": ""
    }
  },
  "theme": {
    "primary": "#ea580c",
    "deep": "#c2410c",
    "bg": "#fffaf5",
    "soft": "#fff1e6"
  },
  "currency": "جنيه",
  "sizeLabels": {
    "small": "صغير",
    "medium": "وسط",
    "large": "كبير"
  },
  "sections": [
    {
      "id": "pizza",
      "title": "البيتزا",
      "groups": [
        {
          "items": [
            {
              "name": "بيتزا مارجريتا",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 110 },
                { "label": "كبير", "price": 150 }
              ]
            },
            {
              "name": "بيتزا رومي",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 110 },
                { "label": "كبير", "price": 160 }
              ]
            },
            {
              "name": "بيتزا مكس جبن",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا مفروم",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا بيروني",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "وسط", "price": 130 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا سلامي",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "وسط", "price": 130 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا سوسيس",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا سجق",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا بسطرمه",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا مكس لحوم",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 200 }
              ]
            },
            {
              "name": "بيتزا شاورما فراخ",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "وسط", "price": 130 },
                { "label": "كبير", "price": 180 }
              ]
            },
            {
              "name": "بيتزا شيش طاووق",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا مشروم",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا كرانشي",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 130 },
                { "label": "كبير", "price": 180 }
              ]
            },
            {
              "name": "بيتزا بانيه",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "وسط", "price": 120 },
                { "label": "كبير", "price": 170 }
              ]
            },
            {
              "name": "بيتزا فاهيتا فراخ",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 180 }
              ]
            },
            {
              "name": "بيتزا تشكن رانش",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا تشكن باربكيو",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا مكس فراخ",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا تونه",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا جمبري",
              "sizes": [
                { "label": "صغير", "price": 150 },
                { "label": "وسط", "price": 200 },
                { "label": "كبير", "price": 250 }
              ]
            },
            {
              "name": "بيتزا سبيط",
              "sizes": [
                { "label": "صغير", "price": 140 },
                { "label": "وسط", "price": 190 },
                { "label": "كبير", "price": 240 }
              ]
            },
            {
              "name": "بيتزا سي فود",
              "sizes": [
                { "label": "صغير", "price": 150 },
                { "label": "وسط", "price": 200 },
                { "label": "كبير", "price": 250 }
              ]
            },
            {
              "name": "بيتزا فور سيزون",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "وسط", "price": 140 },
                { "label": "كبير", "price": 190 }
              ]
            },
            {
              "name": "بيتزا بابا زين",
              "sizes": [
                { "label": "صغير", "price": 130 },
                { "label": "وسط", "price": 170 },
                { "label": "كبير", "price": 210 }
              ]
            }
          ]
        },
        {
          "title": "اضافات البيتزا",
          "items": [
            {
              "name": "كيري",
              "sizes": [
                { "label": "وسط", "price": 30 },
                { "label": "كبير", "price": 50 }
              ]
            },
            {
              "name": "موتزاريلا",
              "sizes": [
                { "label": "وسط", "price": 30 },
                { "label": "كبير", "price": 50 }
              ]
            },
            {
              "name": "حشو اطراف",
              "sizes": [
                { "label": "وسط", "price": 40 },
                { "label": "كبير", "price": 50 }
              ]
            },
            {
              "name": "حشو اضافي",
              "sizes": [
                { "label": "وسط", "price": 40 },
                { "label": "كبير", "price": 50 }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "pasta",
      "title": "قسم المكرونات",
      "groups": [
        {
          "items": [
            {
              "name": "مكرونه وايت صوص",
              "sizes": [
                { "label": "صغير", "price": 40 },
                { "label": "كبير", "price": 60 }
              ]
            },
            {
              "name": "مكرونه شاورما فراخ",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه نجرسكو فراخ",
              "sizes": [
                { "label": "صغير", "price": 70 },
                { "label": "كبير", "price": 90 }
              ]
            },
            {
              "name": "مكرونه كرانشي",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه تشكن رانش",
              "sizes": [
                { "label": "صغير", "price": 70 },
                { "label": "كبير", "price": 90 }
              ]
            },
            {
              "name": "مكرونه تشكن باربكيو",
              "sizes": [
                { "label": "صغير", "price": 70 },
                { "label": "كبير", "price": 90 }
              ]
            },
            {
              "name": "مكرونه مكس فراخ",
              "sizes": [
                { "label": "صغير", "price": 70 },
                { "label": "كبير", "price": 100 }
              ]
            },
            {
              "name": "مكرونه لحم مفروم",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه سجق",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه سوسيس",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه كبده",
              "sizes": [
                { "label": "صغير", "price": 60 },
                { "label": "كبير", "price": 80 }
              ]
            },
            {
              "name": "مكرونه مكس لحوم",
              "sizes": [
                { "label": "صغير", "price": 70 },
                { "label": "كبير", "price": 90 }
              ]
            },
            {
              "name": "مكرونه جمبري",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "كبير", "price": 150 }
              ]
            },
            {
              "name": "مكرونه سبيط",
              "sizes": [
                { "label": "صغير", "price": 80 },
                { "label": "كبير", "price": 140 }
              ]
            },
            {
              "name": "مكرونه سي فود",
              "sizes": [
                { "label": "صغير", "price": 100 },
                { "label": "كبير", "price": 160 }
              ]
            },
            {
              "name": "مكرونه بابا زين",
              "sizes": [
                { "label": "صغير", "price": 90 },
                { "label": "كبير", "price": 150 }
              ]
            }
          ]
        },
        {
          "title": "اضافات المكرونة",
          "items": [
            { "name": "شاورما فراخ", "price": 40 },
            { "name": "لحمة", "price": 40 },
            { "name": "موتزاريلا", "price": 40 }
          ]
        }
      ]
    },
    {
      "id": "crepe-savory",
      "title": "الكريب الحادق",
      "groups": [
        {
          "items": [
            { "name": "كريب موتزاريلا", "price": 50 },
            { "name": "كريب رومي", "price": 60 },
            { "name": "كريب مكس جبن", "price": 70 },
            { "name": "كريب مفروم", "price": 80 },
            { "name": "كريب سجق", "price": 80 },
            { "name": "كريب كفته", "price": 90 },
            { "name": "كريب سوسيس", "price": 80 },
            { "name": "كريب هوت دوج", "price": 80 },
            { "name": "كريب برجر", "price": 90 },
            { "name": "كريب بسطرمه", "price": 100 },
            { "name": "كريب مكس لحوم", "price": 110 },
            { "name": "كريب شاورما فراخ", "price": 100 },
            { "name": "كريب فاهيتا فراخ", "price": 110 },
            { "name": "كريب شيش طاووق", "price": 110 },
            { "name": "كريب سوبر كرانشي", "price": 90 },
            { "name": "كريب زنجر", "price": 90 },
            { "name": "كريب بانيه كرسبي", "price": 80 },
            { "name": "كريب بانيه فريش", "price": 100 },
            { "name": "كريب مكس فراخ", "price": 110 },
            { "name": "كريب فراى داى", "price": 110 },
            { "name": "كريب كوردن بلو", "price": 90 },
            { "name": "كريب بطاطس", "price": 50 },
            { "name": "كريب جمبرى", "price": 150 },
            { "name": "كريب سبيط", "price": 150 },
            { "name": "كريب سي فود", "price": 180 },
            { "name": "كريب كونو لحوم", "price": 120 },
            { "name": "كريب كونو فراخ", "price": 130 },
            { "name": "كريب زين", "price": 150 },
            { "name": "كريب بابا زين", "price": 180 }
          ]
        },
        {
          "title": "اضافات الكريب",
          "items": [
            { "name": "كيري", "price": 30 },
            { "name": "كونو", "price": 30 },
            { "name": "حشو اضافي", "price": 40 }
          ]
        }
      ]
    },
    {
      "id": "crepe-sweet",
      "title": "الكريب الحلو",
      "items": [
        { "name": "كريب شيكولاته", "price": 70 },
        { "name": "كريب شيكولاته اوريو", "price": 90 },
        { "name": "كريب شيكولاته موز", "price": 90 },
        { "name": "كريب شيكولاته مكسرات", "price": 90 },
        { "name": "كريب حلو بابا زين", "price": 100 }
      ]
    },
    {
      "id": "meals",
      "title": "الوجبات",
      "items": [
        { "name": "وجبة كرسبي 3 قطع", "price": 110 },
        { "name": "وجبة كرسبي 5 قطع", "price": 180 },
        { "name": "وجبة كرسبي 9 قطع", "price": 250 },
        { "name": "وجبة بابا زين", "price": 300 }
      ],
      "note": "جميع الوجبات تحتوي علي رز+ عيش+ بطاطس+ صوص"
    },
    {
      "id": "syrian",
      "title": "قسم السوري",
      "groups": [
        {
          "title": "ركن الشاورما",
          "items": [
            { "name": "سندوتش شاورما فراخ", "price": 80 },
            { "name": "سندوتش شاورما فراخ جامبو", "price": 140 },
            { "name": "سندوتش شاورما عربي", "price": 110 },
            { "name": "سندوتش شاورما عربي دبل", "price": 200 },
            { "name": "سندوتش بطاطس سوري", "price": 40 },
            { "name": "موتزاريلا", "price": 50 }
          ]
        },
        {
          "title": "ركن الفتات",
          "items": [
            { "name": "فتة شاورما فراخ", "price": 110 },
            { "name": "فتة تشكن ريزو", "price": 110 },
            { "name": "فتة تشكن رانش", "price": 120 },
            { "name": "فتة تشكن باربكيو", "price": 120 },
            { "name": "فتة بابا زين", "price": 150 }
          ]
        },
        {
          "title": "ركن وجبات الشاورما",
          "items": [
            { "name": "وجبة ثلث شاورما", "price": 180 },
            { "name": "وجبة نص شاورما", "price": 250 },
            { "name": "وجبة كيلو شاورما", "price": 500 },
            { "name": "وجبة ماريا شاورما فراخ", "price": 150 },
            { "name": "وجبة تشيز ماريا", "price": 170 }
          ]
        },
        {
          "title": "ركن البوكسات",
          "items": [
            { "name": "بوكس زين شاورما فراخ", "price": 250 },
            { "name": "بوكس زين قرمشه (كرانشي)", "price": 250 },
            { "name": "بوكس بابا زين (شاورما فراخ+كرانشي)", "price": 300 }
          ],
          "note": "جميع البوكسات تحتوي علي بطاطس وصوصات"
        }
      ]
    },
    {
      "id": "sandwiches",
      "title": "قسم السندوتشات",
      "items": [
        { "name": "ساندوتش كبده", "price": 30 },
        { "name": "ساندوتش كفته", "price": 30 },
        { "name": "ساندوتش سجق", "price": 40 },
        { "name": "ساندوتش سوسيس", "price": 40 },
        { "name": "ساندوتش هوت دوج", "price": 40 },
        { "name": "ساندوتش هوت دوج سوري", "price": 60 },
        { "name": "ساندوتش برجر", "price": 50 },
        { "name": "ساندوتش مكس برجر", "price": 60 },
        { "name": "ساندوتش تشيز برجر", "price": 70 },
        { "name": "ساندوتش دبل برجر", "price": 80 },
        { "name": "ساندوتش دبل تشيز برجر", "price": 90 },
        { "name": "ساندوتش اسماش برجر", "price": 100 },
        { "name": "ساندوتش تشكن برجر", "price": 60 },
        { "name": "ساندوتش تشيز تشكن برجر", "price": 70 },
        { "name": "ساندوتش دبل تشيز تشكن برجر", "price": 80 },
        { "name": "ساندوتش سوبر كرانشي", "price": 70 },
        { "name": "ساندوتش زنجر سوبريم", "price": 70 },
        { "name": "ساندوتش كرسبي", "price": 70 },
        { "name": "ساندوتش فاهيتا فراخ", "price": 70 },
        { "name": "ساندوتش شيش", "price": 70 },
        { "name": "ساندوتش كوردن بلو", "price": 70 },
        { "name": "ساندوتش بابا زين", "price": 100 }
      ]
    },
    {
      "id": "appetizers",
      "title": "مقبلات زين",
      "items": [
        { "name": "باكت بطاطس", "price": 30 },
        { "name": "باكت بطاطس موتزاريلا", "price": 60 },
        { "name": "باكت بطاطس شيدر", "price": 50 },
        { "name": "باكت بطاطس رانش", "price": 50 },
        { "name": "باكت بطاطس باربكيو", "price": 50 },
        { "name": "بصل حلقات", "price": 60 },
        { "name": "مخلل", "price": 10 },
        { "name": "سلطة خضرة", "price": 10 },
        { "name": "كول سلو", "price": 30 },
        { "name": "توميه", "price": 10 },
        { "name": "علبة صوص رانش", "price": 10 },
        { "name": "علبة صوص باربيكيو", "price": 10 },
        { "name": "علبة صوص شيدر", "price": 10 },
        { "name": "علبة صوص برجر", "price": 10 },
        { "name": "كانز", "price": 25 },
        { "name": "مياه", "price": 10 },
        { "name": "بطاطس بابا زين", "price": 60 }
      ],
      "note": "(بطاطس+قطع كرسبي+صوصات)"
    },
    {
      "id": "grill",
      "title": "قسم المشويات",
      "groups": [
        {
          "title": "ركن الوجبات",
          "items": [
            { "name": "ربع فراخ ورك", "price": 110 },
            { "name": "ربع فراخ صدر", "price": 130 },
            { "name": "ربع فراخ شيش", "price": 130 },
            { "name": "نص فرخه", "price": 210 },
            { "name": "فرخه كامله", "price": 400 },
            { "name": "فرخه ساده", "price": 300 },
            { "name": "تلت كفته", "price": 200 },
            { "name": "نص كفته", "price": 310 },
            { "name": "كيلو كفته", "price": 600 },
            { "name": "تلت كبده", "price": 130 },
            { "name": "نص كبده", "price": 210 },
            { "name": "كيلو كبده", "price": 420 }
          ]
        },
        {
          "title": "ركن الصواني",
          "items": [
            { "name": "صنية الكابلز (نص فرخه + 6 صوابع كفته + 2 رز)", "price": 400 },
            { "name": "صنية الصحاب (فرخه + نص كفته + 4 رز)", "price": 700 },
            { "name": "صنية السعاده (فرخه + كيلو كفته + 4 رز)", "price": 900 },
            { "name": "صنية بابا زين (نص فرخه + 12 صوابع كفته + نص شيش طاووق + 6 قطع كرسبي + 4 رز)", "price": 1200 }
          ]
        },
        {
          "title": "اضافات",
          "items": [
            { "name": "رز", "price": 30 },
            { "name": "سلطة", "price": 20 },
            { "name": "عيش", "price": 10 },
            { "name": "طحينة", "price": 10 },
            { "name": "مخلل", "price": 10 }
          ]
        }
      ]
    },
    {
      "id": "hawawshi",
      "title": "حواوشي وش بيتزا",
      "items": [
        { "name": "حواوشي وش بيتزا", "price": 80 }
      ]
    }
  ]
};

/* ---------- Shared Storage & Sync Layer (Menu + Admin Dashboard) ---------- */
const ZEIN_STORE_KEY = "zein_menu_data_v1";
const ZEIN_SESSION_PASS_KEY = "zein_pass";

const ZEIN_STORE = {
  uid(prefix = "i") {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  },

  cloneDefault() {
    return this.migrate(JSON.parse(JSON.stringify(MENU_DATA)));
  },

  stripSecrets(d) {
    if (d && typeof d === "object") {
      if (d.restaurant && typeof d.restaurant === "object") {
        delete d.restaurant.adminPass;
      }
      if (d.settings && typeof d.settings === "object") {
        delete d.settings.adminPass;
      }
    }
    return d;
  },

  migrate(raw) {
    if (!raw || !Array.isArray(raw.sections)) {
      return this.cloneDefault();
    }
    const d = this.stripSecrets(raw);
    d.restaurant = Object.assign({}, MENU_DATA.restaurant, d.restaurant || {});
    if (!Array.isArray(d.restaurant.phones)) {
      d.restaurant.phones = MENU_DATA.restaurant.phones.slice();
    }
    if (d.restaurant.ordering === undefined) d.restaurant.ordering = true;
    if (d.restaurant.isOpen === undefined) d.restaurant.isOpen = true;
    if (typeof d.restaurant.closedMessage !== "string") {
      d.restaurant.closedMessage = "المطعم مغلق حالياً — نسعد باستقبال طلباتكم عند فتح الفرع";
    }
    if (d.restaurant.showInstallBtn === undefined) d.restaurant.showInstallBtn = true;
    if (d.restaurant.noticeEnabled === undefined) d.restaurant.noticeEnabled = true;
    if (typeof d.restaurant.notice !== "string") d.restaurant.notice = "";
    if (typeof d.restaurant.address !== "string") d.restaurant.address = "";
    if (typeof d.restaurant.hours !== "string") d.restaurant.hours = "";
    if (d.restaurant.allowDelivery === undefined) d.restaurant.allowDelivery = true;
    if (d.restaurant.allowPickup === undefined) d.restaurant.allowPickup = true;
    d.restaurant.deliveryFee = Number(d.restaurant.deliveryFee) || 0;
    d.restaurant.minOrder = Number(d.restaurant.minOrder) || 0;
    d.restaurant.social = Object.assign(
      { facebook: "", instagram: "", tiktok: "", maps: "" },
      d.restaurant.social || {}
    );
    d.theme = Object.assign(
      { primary: "#ea580c", deep: "#c2410c", bg: "#fffaf5", soft: "#fff1e6" },
      d.theme || {}
    );
    d.currency = d.currency || MENU_DATA.currency || "جنيه";
    d.sizeLabels = Object.assign({}, MENU_DATA.sizeLabels, d.sizeLabels || {});

    d.sections = d.sections.map((sec, sIdx) => {
      const s = Object.assign({}, sec);
      if (!s.id) s.id = "sec_" + sIdx + "_" + this.uid("s");
      if (typeof s.title !== "string") s.title = "قسم";
      if (s.visible === undefined) s.visible = true;
      if (typeof s.note !== "string") s.note = "";

      let groups = [];
      if (Array.isArray(s.groups) && s.groups.length) {
        groups = s.groups;
      } else {
        groups = [{ id: s.id + "_g0", title: "", note: "", items: Array.isArray(s.items) ? s.items : [] }];
      }

      s.groups = groups.map((grp, gIdx) => {
        const g = Object.assign({}, grp);
        if (!g.id) g.id = s.id + "_g" + gIdx;
        if (typeof g.title !== "string") g.title = "";
        if (typeof g.note !== "string") g.note = "";
        g.items = (Array.isArray(g.items) ? g.items : []).map((rawItem, iIdx) => {
          const it = typeof rawItem === "string" ? { name: rawItem, price: 0 } : Object.assign({}, rawItem);
          if (!it.id) it.id = s.id + "_" + gIdx + "_" + iIdx;
          if (typeof it.name !== "string") it.name = "";
          if (typeof it.note !== "string") it.note = "";
          if (typeof it.badge !== "string") it.badge = "";
          if (it.avail === undefined) it.avail = true;
          if (Array.isArray(it.sizes) && it.sizes.length) {
            it.sizes = it.sizes.map(sz => ({
              label: String(sz?.label || ""),
              price: Number(sz?.price) || 0
            }));
            delete it.price;
          } else {
            it.price = Number(it.price) || 0;
            delete it.sizes;
          }
          return it;
        });
        return g;
      });

      delete s.items;
      return s;
    });

    return d;
  },

  load() {
    try {
      const raw = localStorage.getItem(ZEIN_STORE_KEY);
      if (raw) {
        const parsed = this.migrate(JSON.parse(raw));
        localStorage.setItem(ZEIN_STORE_KEY, JSON.stringify(parsed));
        return parsed;
      }
    } catch (e) {}
    return this.cloneDefault();
  },

  async syncRemote() {
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      if (!res.ok) return null;
      const d = await res.json();
      if (d && Array.isArray(d.sections)) {
        const clean = this.migrate(d);
        try {
          localStorage.setItem(ZEIN_STORE_KEY, JSON.stringify(clean));
        } catch (e) {}
        return clean;
      }
    } catch (e) {}
    return null;
  },

  async save(d, pass) {
    this.stripSecrets(d);
    try {
      localStorage.setItem(ZEIN_STORE_KEY, JSON.stringify(d));
    } catch (e) {}
    const token =
      pass ||
      (typeof sessionStorage !== "undefined" ? sessionStorage.getItem(ZEIN_SESSION_PASS_KEY) : "") ||
      "";
    if (!token) return { ok: false, error: "NO_SESSION" };
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-admin-pass": token
        },
        body: JSON.stringify(d)
      });
      return await res.json();
    } catch (e) {
      return { ok: false, error: "NETWORK" };
    }
  },

  reset() {
    try {
      localStorage.removeItem(ZEIN_STORE_KEY);
    } catch (e) {}
  }
};
