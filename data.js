/* The catalogue: one object per product, hand-edited.

   `main` must match a section name in index.html (سوپرمارکتی / کادویی / فله ای),
   and `spec` keys must be the ones that line's card renders:

     سوپرمارکتی   perBox, perCarton
     کادویی       perBox, weight, perCarton
     فله ای       weight, pack, perCarton

   Photos live in images/src/ and are fitted to the site's frames by
   tools/build-images.py; `img` paths point at the generated images/web/ tree.
   Check the whole file before deploying:  node tools/check-data.mjs          */
const PRODUCTS = [
 {
  "code": 500,
  "name": "راحت الحلقوم پرچمی کادویی",
  "main": "کادویی",
  "cat": "راحت الحلقوم",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/500_1.webp",
   "images/web/gift/500_2.webp"
  ]
 },
 {
  "code": 501,
  "name": "راحت الحلقوم رولتی کادویی",
  "main": "کادویی",
  "cat": "راحت الحلقوم",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/501_1.webp",
   "images/web/gift/501_2.webp"
  ]
 },
 {
  "code": 502,
  "name": "راحت الحلقوم آردی کادویی",
  "main": "کادویی",
  "cat": "راحت الحلقوم",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/502_1.webp",
   "images/web/gift/502_2.webp"
  ]
 },
 {
  "code": 503,
  "name": "باسلوق روکش نارگیل کادویی",
  "main": "کادویی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/503_1.webp",
   "images/web/gift/503_2.webp"
  ]
 },
 {
  "code": 504,
  "name": "باسلوق روکش نارگیل مارشملو کادویی",
  "main": "کادویی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۵۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/504_1.webp",
   "images/web/gift/504_2.webp"
  ]
 },
 {
  "code": 505,
  "name": "باسلوق روکش ترافیلی کادویی",
  "main": "کادویی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۵۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/505_1.webp",
   "images/web/gift/505_2.webp"
  ]
 },
 {
  "code": 506,
  "name": "گز چهار مغز وانیلا کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۲۰ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/506_1.webp",
   "images/web/gift/506_2.webp"
  ]
 },
 {
  "code": 507,
  "name": "گز پسته وانیلا کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/507_1.webp",
   "images/web/gift/507_2.webp"
  ]
 },
 {
  "code": 508,
  "name": "گز پسته‌ای زعفران کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/508_1.webp",
   "images/web/gift/508_2.webp"
  ]
 },
 {
  "code": 509,
  "name": "گز پسته‌ای زعفران گل محمدی کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/509_1.webp",
   "images/web/gift/509_2.webp"
  ]
 },
 {
  "code": 510,
  "name": "گز پسته‌ای شکلات کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/510_1.webp",
   "images/web/gift/510_2.webp"
  ]
 },
 {
  "code": 511,
  "name": "گز گردو وانیلا کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/511_1.webp",
   "images/web/gift/511_2.webp"
  ]
 },
 {
  "code": 512,
  "name": "گز گردو زعفران کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/512_1.webp",
   "images/web/gift/512_2.webp"
  ]
 },
 {
  "code": 513,
  "name": "گز گردو زعفران گل محمدی کادویی",
  "main": "کادویی",
  "cat": "گز",
  "spec": {
   "perBox": "۱۵ تایی",
   "perCarton": "۲۰ باکس",
   "weight": "۴۵۰ گرم"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/gift/513_1.webp",
   "images/web/gift/513_2.webp"
  ]
 },
 {
  "code": 600,
  "name": "لوکوم حبه‌ای دارچین",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/600_1.webp",
   "images/web/bulk/600_2.webp"
  ]
 },
 {
  "code": 601,
  "name": "لوکوم حبه‌ای زنجبیلی",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/601_1.webp",
   "images/web/bulk/601_2.webp"
  ]
 },
 {
  "code": 602,
  "name": "لوکوم رولتی",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/602_1.webp",
   "images/web/bulk/602_2.webp"
  ]
 },
 {
  "code": 603,
  "name": "لوکوم حبه‌ای مارشملو",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/603_1.webp",
   "images/web/bulk/603_2.webp"
  ]
 },
 {
  "code": 604,
  "name": "لوکوم حبه‌ای روکش آردی",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/604_1.webp",
   "images/web/bulk/604_2.webp"
  ]
 },
 {
  "code": 605,
  "name": "لوکوم حبه‌ای روکش کنجد",
  "main": "فله ای",
  "cat": "ساده",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۶ باکس",
   "pack": "باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/605_1.webp",
   "images/web/bulk/605_2.webp"
  ]
 },
 {
  "code": 606,
  "name": "لوکوم دوسر پرس زنجبیلی",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/606_1.webp",
   "images/web/bulk/606_2.webp"
  ]
 },
 {
  "code": 607,
  "name": "لوکوم دوسر پرس دارچین",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/607_1.webp",
   "images/web/bulk/607_2.webp"
  ]
 },
 {
  "code": 608,
  "name": "لوکوم دوسر پرس ۳ طعم روکش نارگیل",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/608_1.webp",
   "images/web/bulk/608_2.webp"
  ]
 },
 {
  "code": 609,
  "name": "لوکوم دوسر پرس ۲ طعم روکش نارگیل",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/609_1.webp",
   "images/web/bulk/609_2.webp"
  ]
 },
 {
  "code": 610,
  "name": "باسلوق دوسر پرس روکش نارگیل",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/610_1.webp",
   "images/web/bulk/610_2.webp"
  ]
 },
 {
  "code": 611,
  "name": "باسلوق دوسر پرس مارشملو",
  "main": "فله ای",
  "cat": "دوسرپرس",
  "spec": {
   "weight": "۳ کیلوگرم",
   "perCarton": "۴ باکس",
   "pack": "نایلکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/bulk/611_1.webp",
   "images/web/bulk/611_2.webp"
  ]
 },
 {
  "code": 798,
  "name": "گز گردویی گل محمدی ویژه",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/798_1.webp",
   "images/web/supermarket/798_2.webp"
  ]
 },
 {
  "code": 799,
  "name": "گز پسته گل محمدی ویژه",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/799_1.webp",
   "images/web/supermarket/799_2.webp"
  ]
 },
 {
  "code": 800,
  "name": "باسلوق ترافیلی ۳ تایی",
  "main": "سوپرمارکتی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۴ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/800_1.webp",
   "images/web/supermarket/800_2.webp"
  ]
 },
 {
  "code": 801,
  "name": "باسلوق کنجدی ۳ تایی",
  "main": "سوپرمارکتی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۴ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/801_1.webp",
   "images/web/supermarket/801_2.webp"
  ]
 },
 {
  "code": 802,
  "name": "باسلوق مارشملو ۳ تایی",
  "main": "سوپرمارکتی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۴ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/802_1.webp",
   "images/web/supermarket/802_2.webp"
  ]
 },
 {
  "code": 803,
  "name": "باسلوق نارگیلی ۳ تایی",
  "main": "سوپرمارکتی",
  "cat": "باسلوق",
  "spec": {
   "perBox": "۲۴ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/803_1.webp",
   "images/web/supermarket/803_2.webp"
  ]
 },
 {
  "code": 804,
  "name": "گز پسته شکلاتی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/804_1.webp",
   "images/web/supermarket/804_2.webp"
  ]
 },
 {
  "code": 805,
  "name": "گز پسته زعفرانی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/805_1.webp",
   "images/web/supermarket/805_2.webp"
  ]
 },
 {
  "code": 806,
  "name": "گز پسته وانیلا گل محمدی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/806_1.webp",
   "images/web/supermarket/806_2.webp"
  ]
 },
 {
  "code": 807,
  "name": "گز پسته وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/807_1.webp",
   "images/web/supermarket/807_2.webp"
  ]
 },
 {
  "code": 808,
  "name": "معجون مسقطی چهار مغز زعفران",
  "main": "سوپرمارکتی",
  "cat": "مسقطی",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/808_1.webp",
   "images/web/supermarket/808_2.webp"
  ]
 },
 {
  "code": 809,
  "name": "معجون مسقطی چهار مغز سیب ترش",
  "main": "سوپرمارکتی",
  "cat": "مسقطی",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/809_1.webp",
   "images/web/supermarket/809_2.webp"
  ]
 },
 {
  "code": 810,
  "name": "معجون مسقطی چهار مغز پرتغالی",
  "main": "سوپرمارکتی",
  "cat": "مسقطی",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/810_1.webp",
   "images/web/supermarket/810_2.webp"
  ]
 },
 {
  "code": 811,
  "name": "معجون مسقطی چهار مغز آلبالو",
  "main": "سوپرمارکتی",
  "cat": "مسقطی",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/811_1.webp",
   "images/web/supermarket/811_2.webp"
  ]
 },
 {
  "code": 812,
  "name": "گز آجیل چهار مغز وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/812_1.webp",
   "images/web/supermarket/812_2.webp"
  ]
 },
 {
  "code": 813,
  "name": "گز گردویی وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/813_1.webp",
   "images/web/supermarket/813_2.webp"
  ]
 },
 {
  "code": 814,
  "name": "گز گردویی زعفران",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۳۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/814_1.webp",
   "images/web/supermarket/814_2.webp"
  ]
 },
 {
  "code": 815,
  "name": "لوکوم بستنی قیفی مارشملو",
  "main": "سوپرمارکتی",
  "cat": "لوکوم",
  "spec": {
   "perBox": "۴۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/815_1.webp",
   "images/web/supermarket/815_2.webp"
  ]
 },
 {
  "code": 816,
  "name": "لوکوم بستنی قیفی میوه‌ای",
  "main": "سوپرمارکتی",
  "cat": "لوکوم",
  "spec": {
   "perBox": "۴۰ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/816_1.webp",
   "images/web/supermarket/816_2.webp"
  ]
 },
 {
  "code": 817,
  "name": "گز آجیل چهار مغز متوسط",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/817_1.webp",
   "images/web/supermarket/817_2.webp"
  ]
 },
 {
  "code": 818,
  "name": "گز پسته وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/818_1.webp",
   "images/web/supermarket/818_2.webp"
  ]
 },
 {
  "code": 819,
  "name": "گز گردویی وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/819_1.webp",
   "images/web/supermarket/819_2.webp"
  ]
 },
 {
  "code": 820,
  "name": "گز گل محمدی وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/820_1.webp",
   "images/web/supermarket/820_2.webp"
  ]
 },
 {
  "code": 821,
  "name": "گز ۳ طعم وانیلا، زعفران، شکلات",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/821_1.webp",
   "images/web/supermarket/821_2.webp"
  ]
 },
 {
  "code": 822,
  "name": "گز ۳ طعم پاستیل",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/822_1.webp",
   "images/web/supermarket/822_2.webp"
  ]
 },
 {
  "code": 823,
  "name": "گز ترافیل وانیلا",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۵۶ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/823_1.webp",
   "images/web/supermarket/823_2.webp"
  ]
 },
 {
  "code": 824,
  "name": "گز پسته گل محمدی سنتی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۶۳ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/824_1.webp",
   "images/web/supermarket/824_2.webp"
  ]
 },
 {
  "code": 825,
  "name": "گز گردو گل محمدی سنتی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۶۳ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/825_1.webp",
   "images/web/supermarket/825_2.webp"
  ]
 },
 {
  "code": 826,
  "name": "گز چهار مغز وانیلا سنتی",
  "main": "سوپرمارکتی",
  "cat": "گز",
  "spec": {
   "perBox": "۶۳ تایی",
   "perCarton": "۸ باکس"
  },
  "exp": "۶ ماه پس از تولید",
  "img": [
   "images/web/supermarket/826_1.webp",
   "images/web/supermarket/826_2.webp"
  ]
 }
];
