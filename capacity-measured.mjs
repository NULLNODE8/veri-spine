// 生成檔（capacity-measure.mjs 逐件量測生成，勿手改）
// 2026-12-22 18:43 繼續極限白模型：web 183 headless Chrome 渲染量測、
// fx/node/scene 欄位錨定、density 中文複量、escalateTo 容量校準。
export const CAPACITY_MEASURED = {
 "web:hero-giant-type": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..1 高度 856px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 856
   },
   "mobileHeights": {
    "1": 573
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "web:ledger-list": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 227/315/402/490/577/664/752/839/926/1014/1101/1189/1276/1363/1451/1538/1625/1713/1800/1888/1975/2062/2150/2237px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 227,
    "2": 315,
    "3": 402,
    "4": 490,
    "5": 577,
    "6": 664,
    "7": 752,
    "8": 839,
    "9": 926,
    "10": 1014,
    "11": 1101,
    "12": 1189,
    "13": 1276,
    "14": 1363,
    "15": 1451,
    "16": 1538,
    "17": 1625,
    "18": 1713,
    "19": 1800,
    "20": 1888,
    "21": 1975,
    "22": 2062,
    "23": 2150,
    "24": 2237
   },
   "mobileHeights": {
    "1": 255,
    "2": 403,
    "3": 550,
    "4": 698,
    "5": 845,
    "6": 992,
    "7": 1140,
    "8": 1287,
    "9": 1434,
    "10": 1582,
    "11": 1729,
    "12": 1877,
    "13": 2024,
    "14": 2171,
    "15": 2319,
    "16": 2466,
    "17": 2613,
    "18": 2761,
    "19": 2908,
    "20": 3056,
    "21": 3203,
    "22": 3350,
    "23": 3498,
    "24": 3645
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:wabisabi-blank": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 274/274/274/274/274/274/274/274/274/274/274/274px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 274,
    "2": 274,
    "3": 274,
    "4": 274,
    "5": 274,
    "6": 274,
    "7": 274,
    "8": 274,
    "9": 274,
    "10": 274,
    "11": 274,
    "12": 274
   },
   "mobileHeights": {
    "1": 166,
    "2": 166,
    "3": 166,
    "4": 166,
    "5": 166,
    "6": 166,
    "7": 166,
    "8": 166,
    "9": 166,
    "10": 166,
    "11": 166,
    "12": 166
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:receipt-checkout": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520/520px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 520,
    "2": 520,
    "3": 520,
    "4": 520,
    "5": 520,
    "6": 520,
    "7": 520,
    "8": 520,
    "9": 520,
    "10": 520,
    "11": 520,
    "12": 520,
    "13": 520,
    "14": 520,
    "15": 520,
    "16": 520,
    "17": 520,
    "18": 520,
    "19": 520,
    "20": 520,
    "21": 520,
    "22": 520,
    "23": 520,
    "24": 520
   },
   "mobileHeights": {
    "1": 488,
    "2": 488,
    "3": 488,
    "4": 488,
    "5": 488,
    "6": 488,
    "7": 488,
    "8": 488,
    "9": 488,
    "10": 488,
    "11": 488,
    "12": 488,
    "13": 488,
    "14": 488,
    "15": 488,
    "16": 488,
    "17": 488,
    "18": 488,
    "19": 488,
    "20": 488,
    "21": 488,
    "22": 488,
    "23": 488,
    "24": 488
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:order-summary-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:order-summary-bar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:data-anchor": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..1 高度 335px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 335
   },
   "mobileHeights": {
    "1": 298
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "web:manga-panels": {
  "sweet": 11,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 268/282/412/556/570/700/844/858/988/1132/1146/1276px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 482px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 268,
    "2": 282,
    "3": 412,
    "4": 556,
    "5": 570,
    "6": 700,
    "7": 844,
    "8": 858,
    "9": 988,
    "10": 1132,
    "11": 1146,
    "12": 1276
   },
   "mobileHeights": {
    "1": 236,
    "2": 380,
    "3": 524,
    "4": 668,
    "5": 812,
    "6": 956,
    "7": 1100,
    "8": 1244,
    "9": 1388,
    "10": 1532,
    "11": 1676,
    "12": 1820
   },
   "itemW": 482,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:swiss-grid": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 239/267/267/391/391/391/516/516/516/640/640/640px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 280px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 267,
    "3": 267,
    "4": 391,
    "5": 391,
    "6": 391,
    "7": 516,
    "8": 516,
    "9": 516,
    "10": 640,
    "11": 640,
    "12": 640
   },
   "mobileHeights": {
    "1": 235,
    "2": 359,
    "3": 484,
    "4": 608,
    "5": 733,
    "6": 857,
    "7": 982,
    "8": 1107,
    "9": 1231,
    "10": 1356,
    "11": 1480,
    "12": 1605
   },
   "itemW": 280,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:vertical-signage": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..1 高度 389px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 389
   },
   "mobileHeights": {
    "1": 251
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "web:timeline": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 189/240/292/343/394/445/496/548/599/650/701/752px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 189,
    "2": 240,
    "3": 292,
    "4": 343,
    "5": 394,
    "6": 445,
    "7": 496,
    "8": 548,
    "9": 599,
    "10": 650,
    "11": 701,
    "12": 752
   },
   "mobileHeights": {
    "1": 157,
    "2": 208,
    "3": 287,
    "4": 338,
    "5": 389,
    "6": 440,
    "7": 492,
    "8": 570,
    "9": 621,
    "10": 672,
    "11": 723,
    "12": 775
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:editorial-split": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 958/958/958/958/958/958/958/958/958/958/958/958px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 497px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 958,
    "2": 958,
    "3": 958,
    "4": 958,
    "5": 958,
    "6": 958,
    "7": 958,
    "8": 958,
    "9": 958,
    "10": 958,
    "11": 958,
    "12": 958
   },
   "mobileHeights": {
    "1": 712,
    "2": 712,
    "3": 712,
    "4": 712,
    "5": 712,
    "6": 712,
    "7": 712,
    "8": 712,
    "9": 712,
    "10": 712,
    "11": 712,
    "12": 712
   },
   "itemW": 497,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:empty-state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..1 高度 324px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 324
   },
   "mobileHeights": {
    "1": 347
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:message-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:message-list（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "web:form-steps": {
  "sweet": 11,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 279/367/455/544/632/720/808/896/984/1072/1160/1248/1336/1425/1513/1601/1689/1777/1865/1953px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 520px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 279,
    "2": 367,
    "3": 455,
    "4": 544,
    "5": 632,
    "6": 720,
    "7": 808,
    "8": 896,
    "9": 984,
    "10": 1072,
    "11": 1160,
    "12": 1248,
    "13": 1336,
    "14": 1425,
    "15": 1513,
    "16": 1601,
    "17": 1689,
    "18": 1777,
    "19": 1865,
    "20": 1953
   },
   "mobileHeights": {
    "1": 247,
    "2": 335,
    "3": 423,
    "4": 512,
    "5": 600,
    "6": 688,
    "7": 776,
    "8": 864,
    "9": 952,
    "10": 1040,
    "11": 1128,
    "12": 1216,
    "13": 1304,
    "14": 1393,
    "15": 1481,
    "16": 1569,
    "17": 1657,
    "18": 1745,
    "19": 1833,
    "20": 1921
   },
   "itemW": 520,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:price-table": {
  "sweet": 8,
  "soft": 8,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..8 高度 304/304/331/520/520/520/709/709px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 280px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 304,
    "2": 304,
    "3": 331,
    "4": 520,
    "5": 520,
    "6": 520,
    "7": 709,
    "8": 709
   },
   "mobileHeights": {
    "1": 299,
    "2": 461,
    "3": 622,
    "4": 811,
    "5": 973,
    "6": 1135,
    "7": 1324,
    "8": 1486
   },
   "itemW": 280,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:comparison-table",
   "web:drilldown-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:comparison-table／web:drilldown-table（目標 hard 24/24＞來源 8 校準實查 E3、語意選擇 E4）"
 },
 "web:faq-list": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 211/284/357/430/503/576/649/722/795/868/941/1014px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 211,
    "2": 284,
    "3": 357,
    "4": 430,
    "5": 503,
    "6": 576,
    "7": 649,
    "8": 722,
    "9": 795,
    "10": 868,
    "11": 941,
    "12": 1014
   },
   "mobileHeights": {
    "1": 179,
    "2": 252,
    "3": 325,
    "4": 398,
    "5": 471,
    "6": 544,
    "7": 617,
    "8": 690,
    "9": 763,
    "10": 836,
    "11": 909,
    "12": 982
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:gallery-grid": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 768/448/341/288/451/451/451/451/615/615/615/615/779/779/779/779/942/942/942/942/1106/1106/1106/1106px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 24,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 200px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 768,
    "2": 448,
    "3": 341,
    "4": 288,
    "5": 451,
    "6": 451,
    "7": 451,
    "8": 451,
    "9": 615,
    "10": 615,
    "11": 615,
    "12": 615,
    "13": 779,
    "14": 779,
    "15": 779,
    "16": 779,
    "17": 942,
    "18": 942,
    "19": 942,
    "20": 942,
    "21": 1106,
    "22": 1106,
    "23": 1106,
    "24": 1106
   },
   "mobileHeights": {
    "1": 357,
    "2": 623,
    "3": 888,
    "4": 1153,
    "5": 1418,
    "6": 1684,
    "7": 1949,
    "8": 2214,
    "9": 2479,
    "10": 2745,
    "11": 3010,
    "12": 3275,
    "13": 3540,
    "14": 3806,
    "15": 4071,
    "16": 4336,
    "17": 4601,
    "18": 4867,
    "19": 5132,
    "20": 5397,
    "21": 5662,
    "22": 5928,
    "23": 6193,
    "24": 6458
   },
   "itemW": 200,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:works-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:works-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:quote-wall": {
  "sweet": 6,
  "soft": 6,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..6 高度 216/246/276/442/442/442px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 261px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 216,
    "2": 246,
    "3": 276,
    "4": 442,
    "5": 442,
    "6": 442
   },
   "mobileHeights": {
    "1": 214,
    "2": 350,
    "3": 486,
    "4": 622,
    "5": 758,
    "6": 895
   },
   "itemW": 261,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（目標 hard 12＞來源 6 校準實查 E3、語意選擇 E4）"
 },
 "web:countdown-banner": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 278/278/278/278/278/278/278/278/278/278/278/278px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 4,
   "hard": 4,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 41px／手機 23px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 278,
    "2": 278,
    "3": 278,
    "4": 278,
    "5": 278,
    "6": 278,
    "7": 278,
    "8": 278,
    "9": 278,
    "10": 278,
    "11": 278,
    "12": 278
   },
   "mobileHeights": {
    "1": 218,
    "2": 218,
    "3": 218,
    "4": 218,
    "5": 218,
    "6": 218,
    "7": 218,
    "8": 218,
    "9": 218,
    "10": 218,
    "11": 218,
    "12": 218
   },
   "itemW": 41,
   "mobileItemW": 23,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:footer-cta": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 247/247/247/247/247/247/247/247/247/247/247/247px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 247,
    "2": 247,
    "3": 247,
    "4": 247,
    "5": 247,
    "6": 247,
    "7": 247,
    "8": 247,
    "9": 247,
    "10": 247,
    "11": 247,
    "12": 247
   },
   "mobileHeights": {
    "1": 215,
    "2": 215,
    "3": 215,
    "4": 215,
    "5": 215,
    "6": 215,
    "7": 215,
    "8": 215,
    "9": 215,
    "10": 215,
    "11": 215,
    "12": 215
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:article-list": {
  "sweet": 7,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 280/423/565/707/849/992/1134/1276/1419/1561/1703/1845px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 280,
    "2": 423,
    "3": 565,
    "4": 707,
    "5": 849,
    "6": 992,
    "7": 1134,
    "8": 1276,
    "9": 1419,
    "10": 1561,
    "11": 1703,
    "12": 1845
   },
   "mobileHeights": {
    "1": 297,
    "2": 467,
    "3": 658,
    "4": 827,
    "5": 1018,
    "6": 1188,
    "7": 1379,
    "8": 1548,
    "9": 1739,
    "10": 1909,
    "11": 2100,
    "12": 2269
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:shop-grid": {
  "sweet": 3,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 695/695/695/1217/1217/1217/1740/1740/1740/2262/2262/2262/2785/2785/2785/3307/3307/3307/3830/3830/3830/4352/4352/4352px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 269px／手機 162px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 695,
    "2": 695,
    "3": 695,
    "4": 1217,
    "5": 1217,
    "6": 1217,
    "7": 1740,
    "8": 1740,
    "9": 1740,
    "10": 2262,
    "11": 2262,
    "12": 2262,
    "13": 2785,
    "14": 2785,
    "15": 2785,
    "16": 3307,
    "17": 3307,
    "18": 3307,
    "19": 3830,
    "20": 3830,
    "21": 3830,
    "22": 4352,
    "23": 4352,
    "24": 4352
   },
   "mobileHeights": {
    "1": 616,
    "2": 676,
    "3": 1131,
    "4": 1136,
    "5": 1563,
    "6": 1563,
    "7": 1990,
    "8": 2051,
    "9": 2506,
    "10": 2511,
    "11": 2938,
    "12": 2938,
    "13": 3365,
    "14": 3426,
    "15": 3880,
    "16": 3885,
    "17": 4312,
    "18": 4312,
    "19": 4740,
    "20": 4801,
    "21": 5255,
    "22": 5260,
    "23": 5687,
    "24": 5687
   },
   "itemW": 269,
   "mobileItemW": 162,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list",
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list／web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:article-body": {
  "sweet": 9,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 546/653/717/794/858/935/999/1106/1170/1247/1311/1389px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 600px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 546,
    "2": 653,
    "3": 717,
    "4": 794,
    "5": 858,
    "6": 935,
    "7": 999,
    "8": 1106,
    "9": 1170,
    "10": 1247,
    "11": 1311,
    "12": 1389
   },
   "mobileHeights": {
    "1": 466,
    "2": 632,
    "3": 696,
    "4": 833,
    "5": 897,
    "6": 1033,
    "7": 1097,
    "8": 1263,
    "9": 1327,
    "10": 1463,
    "11": 1527,
    "12": 1664
   },
   "itemW": 600,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:data-chart": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615/615px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 615,
    "2": 615,
    "3": 615,
    "4": 615,
    "5": 615,
    "6": 615,
    "7": 615,
    "8": 615,
    "9": 615,
    "10": 615,
    "11": 615,
    "12": 615,
    "13": 615,
    "14": 615,
    "15": 615,
    "16": 615,
    "17": 615,
    "18": 615,
    "19": 615,
    "20": 615,
    "21": 615,
    "22": 615,
    "23": 615,
    "24": 615
   },
   "mobileHeights": {
    "1": 403,
    "2": 403,
    "3": 403,
    "4": 403,
    "5": 403,
    "6": 403,
    "7": 403,
    "8": 403,
    "9": 403,
    "10": 403,
    "11": 403,
    "12": 403,
    "13": 403,
    "14": 403,
    "15": 403,
    "16": 403,
    "17": 403,
    "18": 403,
    "19": 403,
    "20": 403,
    "21": 403,
    "22": 403,
    "23": 403,
    "24": 403
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:booking": {
  "sweet": 11,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 528/591/654/717/781/844/907/970/1033/1097/1160/1223/1286/1349/1412/1476/1539/1602/1665/1728px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 4,
   "hard": 6,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 52px／手機 52px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 528,
    "2": 591,
    "3": 654,
    "4": 717,
    "5": 781,
    "6": 844,
    "7": 907,
    "8": 970,
    "9": 1033,
    "10": 1097,
    "11": 1160,
    "12": 1223,
    "13": 1286,
    "14": 1349,
    "15": 1412,
    "16": 1476,
    "17": 1539,
    "18": 1602,
    "19": 1665,
    "20": 1728
   },
   "mobileHeights": {
    "1": 540,
    "2": 603,
    "3": 666,
    "4": 730,
    "5": 793,
    "6": 856,
    "7": 919,
    "8": 982,
    "9": 1046,
    "10": 1109,
    "11": 1172,
    "12": 1235,
    "13": 1298,
    "14": 1361,
    "15": 1425,
    "16": 1488,
    "17": 1551,
    "18": 1614,
    "19": 1677,
    "20": 1741
   },
   "itemW": 52,
   "mobileItemW": 52,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:locations": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 379/379/379/615/615/615/852/852/852/1088/1088/1088px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 280px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 379,
    "2": 379,
    "3": 379,
    "4": 615,
    "5": 615,
    "6": 615,
    "7": 852,
    "8": 852,
    "9": 852,
    "10": 1088,
    "11": 1088,
    "12": 1088
   },
   "mobileHeights": {
    "1": 347,
    "2": 583,
    "3": 820,
    "4": 1056,
    "5": 1293,
    "6": 1529,
    "7": 1766,
    "8": 2003,
    "9": 2239,
    "10": 2476,
    "11": 2712,
    "12": 2949
   },
   "itemW": 280,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:notice-bar": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 68/68/68/68/68/68/68/68/68/68/68/68px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 68,
    "2": 68,
    "3": 68,
    "4": 68,
    "5": 68,
    "6": 68,
    "7": 68,
    "8": 68,
    "9": 68,
    "10": 68,
    "11": 68,
    "12": 68
   },
   "mobileHeights": {
    "1": 82,
    "2": 82,
    "3": 82,
    "4": 82,
    "5": 82,
    "6": 82,
    "7": 82,
    "8": 82,
    "9": 82,
    "10": 82,
    "11": 82,
    "12": 82
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:stock-badge"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:stock-badge（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:modal-dialog": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 265/265/265/265/265/265/265/265/265/265/265/265px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 265,
    "2": 265,
    "3": 265,
    "4": 265,
    "5": 265,
    "6": 265,
    "7": 265,
    "8": 265,
    "9": 265,
    "10": 265,
    "11": 265,
    "12": 265
   },
   "mobileHeights": {
    "1": 277,
    "2": 277,
    "3": 277,
    "4": 277,
    "5": 277,
    "6": 277,
    "7": 277,
    "8": 277,
    "9": 277,
    "10": 277,
    "11": 277,
    "12": 277
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drawer-sheet"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drawer-sheet（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:login-demo": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 421/421/421/421/421/421/421/421/421/421/421/421/421/421/421/421/421/421/421/421px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 520px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 421,
    "2": 421,
    "3": 421,
    "4": 421,
    "5": 421,
    "6": 421,
    "7": 421,
    "8": 421,
    "9": 421,
    "10": 421,
    "11": 421,
    "12": 421,
    "13": 421,
    "14": 421,
    "15": 421,
    "16": 421,
    "17": 421,
    "18": 421,
    "19": 421,
    "20": 421
   },
   "mobileHeights": {
    "1": 412,
    "2": 412,
    "3": 412,
    "4": 412,
    "5": 412,
    "6": 412,
    "7": 412,
    "8": 412,
    "9": 412,
    "10": 412,
    "11": 412,
    "12": 412,
    "13": 412,
    "14": 412,
    "15": 412,
    "16": 412,
    "17": 412,
    "18": 412,
    "19": 412,
    "20": 412
   },
   "itemW": 520,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:video-embed": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705/705px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 705,
    "2": 705,
    "3": 705,
    "4": 705,
    "5": 705,
    "6": 705,
    "7": 705,
    "8": 705,
    "9": 705,
    "10": 705,
    "11": 705,
    "12": 705,
    "13": 705,
    "14": 705,
    "15": 705,
    "16": 705,
    "17": 705,
    "18": 705,
    "19": 705,
    "20": 705,
    "21": 705,
    "22": 705,
    "23": 705,
    "24": 705
   },
   "mobileHeights": {
    "1": 411,
    "2": 411,
    "3": 411,
    "4": 411,
    "5": 411,
    "6": 411,
    "7": 411,
    "8": 411,
    "9": 411,
    "10": 411,
    "11": 411,
    "12": 411,
    "13": 411,
    "14": 411,
    "15": 411,
    "16": 411,
    "17": 411,
    "18": 411,
    "19": 411,
    "20": 411,
    "21": 411,
    "22": 411,
    "23": 411,
    "24": 411
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:audio-player": {
  "sweet": 14,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 406/463/520/577/634/691/748/805/862/919/976/1033/1090/1147/1204/1261/1318/1375/1432/1489/1546/1603/1660/1717px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 406,
    "2": 463,
    "3": 520,
    "4": 577,
    "5": 634,
    "6": 691,
    "7": 748,
    "8": 805,
    "9": 862,
    "10": 919,
    "11": 976,
    "12": 1033,
    "13": 1090,
    "14": 1147,
    "15": 1204,
    "16": 1261,
    "17": 1318,
    "18": 1375,
    "19": 1432,
    "20": 1489,
    "21": 1546,
    "22": 1603,
    "23": 1660,
    "24": 1717
   },
   "mobileHeights": {
    "1": 475,
    "2": 550,
    "3": 626,
    "4": 701,
    "5": 776,
    "6": 852,
    "7": 927,
    "8": 1002,
    "9": 1078,
    "10": 1153,
    "11": 1229,
    "12": 1304,
    "13": 1379,
    "14": 1455,
    "15": 1530,
    "16": 1605,
    "17": 1681,
    "18": 1756,
    "19": 1832,
    "20": 1907,
    "21": 1982,
    "22": 2058,
    "23": 2133,
    "24": 2208
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:pricing-toggle": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 415/421/448/690/696/696/938/943/943/1185/1191/1191/1433/1439/1439/1681/1687/1687/1929/1934/1934/2176/2182/2182px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 280px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 415,
    "2": 421,
    "3": 448,
    "4": 690,
    "5": 696,
    "6": 696,
    "7": 938,
    "8": 943,
    "9": 943,
    "10": 1185,
    "11": 1191,
    "12": 1191,
    "13": 1433,
    "14": 1439,
    "15": 1439,
    "16": 1681,
    "17": 1687,
    "18": 1687,
    "19": 1929,
    "20": 1934,
    "21": 1934,
    "22": 2176,
    "23": 2182,
    "24": 2182
   },
   "mobileHeights": {
    "1": 410,
    "2": 631,
    "3": 846,
    "4": 1088,
    "5": 1308,
    "6": 1523,
    "7": 1765,
    "8": 1986,
    "9": 2201,
    "10": 2443,
    "11": 2664,
    "12": 2879,
    "13": 3121,
    "14": 3341,
    "15": 3556,
    "16": 3798,
    "17": 4019,
    "18": 4234,
    "19": 4476,
    "20": 4697,
    "21": 4912,
    "22": 5154,
    "23": 5374,
    "24": 5589
   },
   "itemW": 280,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:team-members": {
  "sweet": 9,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 438/466/466/756/756/756/1047/1047/1047/1337/1337/1337px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 264px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 438,
    "2": 466,
    "3": 466,
    "4": 756,
    "5": 756,
    "6": 756,
    "7": 1047,
    "8": 1047,
    "9": 1047,
    "10": 1337,
    "11": 1337,
    "12": 1337
   },
   "mobileHeights": {
    "1": 434,
    "2": 724,
    "3": 1015,
    "4": 1305,
    "5": 1595,
    "6": 1885,
    "7": 2175,
    "8": 2466,
    "9": 2756,
    "10": 3046,
    "11": 3336,
    "12": 3626
   },
   "itemW": 264,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:speaker-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:speaker-grid（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:logo-wall": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 301/301/301/301/301/397/397/397/397/397/493/493/493/493/493/589/589/589/589/589/685/685/685/685px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 20,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 168px／手機 167px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 301,
    "2": 301,
    "3": 301,
    "4": 301,
    "5": 301,
    "6": 397,
    "7": 397,
    "8": 397,
    "9": 397,
    "10": 397,
    "11": 493,
    "12": 493,
    "13": 493,
    "14": 493,
    "15": 493,
    "16": 589,
    "17": 589,
    "18": 589,
    "19": 589,
    "20": 589,
    "21": 685,
    "22": 685,
    "23": 685,
    "24": 685
   },
   "mobileHeights": {
    "1": 291,
    "2": 291,
    "3": 387,
    "4": 387,
    "5": 483,
    "6": 483,
    "7": 579,
    "8": 579,
    "9": 675,
    "10": 675,
    "11": 771,
    "12": 771,
    "13": 867,
    "14": 867,
    "15": 963,
    "16": 963,
    "17": 1059,
    "18": 1059,
    "19": 1155,
    "20": 1155,
    "21": 1251,
    "22": 1251,
    "23": 1347,
    "24": 1347
   },
   "itemW": 168,
   "mobileItemW": 167,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sponsor-wall"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sponsor-wall（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:works-list": {
  "sweet": 6,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 967/671/563/949/949/949/1336/1336/1336/1722/1722/1722px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 264px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 967,
    "2": 671,
    "3": 563,
    "4": 949,
    "5": 949,
    "6": 949,
    "7": 1336,
    "8": 1336,
    "9": 1336,
    "10": 1722,
    "11": 1722,
    "12": 1722
   },
   "mobileHeights": {
    "1": 606,
    "2": 1046,
    "3": 1485,
    "4": 1925,
    "5": 2365,
    "6": 2805,
    "7": 3244,
    "8": 3684,
    "9": 4124,
    "10": 4563,
    "11": 5003,
    "12": 5443
   },
   "itemW": 264,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:work-detail": {
  "sweet": 3,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 1015/1092/1156/1233/1297/1374/1438/1515/1579/1657/1721/1798px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 680px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 1015,
    "2": 1092,
    "3": 1156,
    "4": 1233,
    "5": 1297,
    "6": 1374,
    "7": 1438,
    "8": 1515,
    "9": 1579,
    "10": 1657,
    "11": 1721,
    "12": 1798
   },
   "mobileHeights": {
    "1": 802,
    "2": 908,
    "3": 972,
    "4": 1079,
    "5": 1143,
    "6": 1250,
    "7": 1314,
    "8": 1421,
    "9": 1485,
    "10": 1592,
    "11": 1656,
    "12": 1762
   },
   "itemW": 680,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list",
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list／web:data-table（目標 hard 24/24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:site-search": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 297/297/297/297/297/297/297/297/297/297/297/297px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 297,
    "2": 297,
    "3": 297,
    "4": 297,
    "5": 297,
    "6": 297,
    "7": 297,
    "8": 297,
    "9": 297,
    "10": 297,
    "11": 297,
    "12": 297
   },
   "mobileHeights": {
    "1": 287,
    "2": 287,
    "3": 287,
    "4": 287,
    "5": 287,
    "6": 287,
    "7": 287,
    "8": 287,
    "9": 287,
    "10": 287,
    "11": 287,
    "12": 287
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:review-wall": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 334/365/425/675/675/675/924/924/924/1174/1174/1174px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 264px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 334,
    "2": 365,
    "3": 425,
    "4": 675,
    "5": 675,
    "6": 675,
    "7": 924,
    "8": 924,
    "9": 924,
    "10": 1174,
    "11": 1174,
    "12": 1174
   },
   "mobileHeights": {
    "1": 355,
    "2": 544,
    "3": 733,
    "4": 922,
    "5": 1111,
    "6": 1300,
    "7": 1489,
    "8": 1678,
    "9": 1867,
    "10": 2056,
    "11": 2245,
    "12": 2434
   },
   "itemW": 264,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:process-steps": {
  "sweet": 8,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 303/430/557/684/812/939/1066/1193/1320/1447/1574/1701px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 303,
    "2": 430,
    "3": 557,
    "4": 684,
    "5": 812,
    "6": 939,
    "7": 1066,
    "8": 1193,
    "9": 1320,
    "10": 1447,
    "11": 1574,
    "12": 1701
   },
   "mobileHeights": {
    "1": 321,
    "2": 476,
    "3": 631,
    "4": 787,
    "5": 942,
    "6": 1097,
    "7": 1252,
    "8": 1407,
    "9": 1562,
    "10": 1717,
    "11": 1872,
    "12": 2027
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:page-toc": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 201/201/201/201/201/201/201/201/201/201/201/201px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 201,
    "2": 201,
    "3": 201,
    "4": 201,
    "5": 201,
    "6": 201,
    "7": 201,
    "8": 201,
    "9": 201,
    "10": 201,
    "11": 201,
    "12": 201
   },
   "mobileHeights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 191,
    "5": 191,
    "6": 191,
    "7": 191,
    "8": 191,
    "9": 191,
    "10": 191,
    "11": 191,
    "12": 191
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:newsletter": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 440/440/440/440/440/440/440/440/440/440/440/440/440/440/440/440/440/440/440/440px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 520px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 440,
    "2": 440,
    "3": 440,
    "4": 440,
    "5": 440,
    "6": 440,
    "7": 440,
    "8": 440,
    "9": 440,
    "10": 440,
    "11": 440,
    "12": 440,
    "13": 440,
    "14": 440,
    "15": 440,
    "16": 440,
    "17": 440,
    "18": 440,
    "19": 440,
    "20": 440
   },
   "mobileHeights": {
    "1": 459,
    "2": 459,
    "3": 459,
    "4": 459,
    "5": 459,
    "6": 459,
    "7": 459,
    "8": 459,
    "9": 459,
    "10": 459,
    "11": 459,
    "12": 459,
    "13": 459,
    "14": 459,
    "15": 459,
    "16": 459,
    "17": 459,
    "18": 459,
    "19": 459,
    "20": 459
   },
   "itemW": 520,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:contact-card": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 604/604/604/604/604/604/604/604/604/604/604/604px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 628px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 604,
    "2": 604,
    "3": 604,
    "4": 604,
    "5": 604,
    "6": 604,
    "7": 604,
    "8": 604,
    "9": 604,
    "10": 604,
    "11": 604,
    "12": 604
   },
   "mobileHeights": {
    "1": 888,
    "2": 888,
    "3": 888,
    "4": 888,
    "5": 888,
    "6": 888,
    "7": 888,
    "8": 888,
    "9": 888,
    "10": 888,
    "11": 888,
    "12": 888
   },
   "itemW": 628,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:comparison-table": {
  "sweet": 14,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 452/506/561/615/670/725/779/834/888/943/998/1052/1107/1161/1216/1271/1325/1380/1434/1489/1544/1598/1653/1707px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 452,
    "2": 506,
    "3": 561,
    "4": 615,
    "5": 670,
    "6": 725,
    "7": 779,
    "8": 834,
    "9": 888,
    "10": 943,
    "11": 998,
    "12": 1052,
    "13": 1107,
    "14": 1161,
    "15": 1216,
    "16": 1271,
    "17": 1325,
    "18": 1380,
    "19": 1434,
    "20": 1489,
    "21": 1544,
    "22": 1598,
    "23": 1653,
    "24": 1707
   },
   "mobileHeights": {
    "1": 457,
    "2": 511,
    "3": 566,
    "4": 621,
    "5": 675,
    "6": 730,
    "7": 784,
    "8": 839,
    "9": 894,
    "10": 948,
    "11": 1003,
    "12": 1057,
    "13": 1112,
    "14": 1166,
    "15": 1221,
    "16": 1276,
    "17": 1330,
    "18": 1385,
    "19": 1439,
    "20": 1494,
    "21": 1549,
    "22": 1603,
    "23": 1658,
    "24": 1712
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drilldown-table",
   "web:pagination"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drilldown-table／web:pagination（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:agenda": {
  "sweet": 7,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 331/457/584/710/837/964/1090/1217/1343/1470/1596/1723px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 16,
   "hard": 16,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 136px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 331,
    "2": 457,
    "3": 584,
    "4": 710,
    "5": 837,
    "6": 964,
    "7": 1090,
    "8": 1217,
    "9": 1343,
    "10": 1470,
    "11": 1596,
    "12": 1723
   },
   "mobileHeights": {
    "1": 352,
    "2": 510,
    "3": 667,
    "4": 825,
    "5": 983,
    "6": 1141,
    "7": 1299,
    "8": 1456,
    "9": 1614,
    "10": 1772,
    "11": 1930,
    "12": 2087
   },
   "itemW": 136,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:guestbook-wall": {
  "sweet": 4,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 685/829/972/1116/1259/1403/1546/1690/1833/1977/2120/2264/2407/2551/2694/2838/2981/3125/3268/3412px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 685,
    "2": 829,
    "3": 972,
    "4": 1116,
    "5": 1259,
    "6": 1403,
    "7": 1546,
    "8": 1690,
    "9": 1833,
    "10": 1977,
    "11": 2120,
    "12": 2264,
    "13": 2407,
    "14": 2551,
    "15": 2694,
    "16": 2838,
    "17": 2981,
    "18": 3125,
    "19": 3268,
    "20": 3412
   },
   "mobileHeights": {
    "1": 790,
    "2": 963,
    "3": 1135,
    "4": 1336,
    "5": 1508,
    "6": 1681,
    "7": 1853,
    "8": 2054,
    "9": 2226,
    "10": 2398,
    "11": 2571,
    "12": 2772,
    "13": 2944,
    "14": 3116,
    "15": 3289,
    "16": 3490,
    "17": 3662,
    "18": 3834,
    "19": 4007,
    "20": 4208
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:poll": {
  "sweet": 10,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 391/479/567/655/743/831/919/1007/1095/1183/1271/1359/1447/1535/1623/1711/1799/1887/1975/2063px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 4,
   "hard": 4,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 4px／手機 4px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 391,
    "2": 479,
    "3": 567,
    "4": 655,
    "5": 743,
    "6": 831,
    "7": 919,
    "8": 1007,
    "9": 1095,
    "10": 1183,
    "11": 1271,
    "12": 1359,
    "13": 1447,
    "14": 1535,
    "15": 1623,
    "16": 1711,
    "17": 1799,
    "18": 1887,
    "19": 1975,
    "20": 2063
   },
   "mobileHeights": {
    "1": 381,
    "2": 469,
    "3": 557,
    "4": 645,
    "5": 733,
    "6": 821,
    "7": 909,
    "8": 997,
    "9": 1085,
    "10": 1173,
    "11": 1261,
    "12": 1349,
    "13": 1437,
    "14": 1525,
    "15": 1613,
    "16": 1701,
    "17": 1789,
    "18": 1877,
    "19": 1965,
    "20": 2053
   },
   "itemW": 4,
   "mobileItemW": 4,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:fundraising-progress": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 493/545/598/650/702/754/806/859/911/963/1015/1067px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 493,
    "2": 545,
    "3": 598,
    "4": 650,
    "5": 702,
    "6": 754,
    "7": 806,
    "8": 859,
    "9": 911,
    "10": 963,
    "11": 1015,
    "12": 1067
   },
   "mobileHeights": {
    "1": 556,
    "2": 608,
    "3": 660,
    "4": 713,
    "5": 765,
    "6": 817,
    "7": 869,
    "8": 921,
    "9": 974,
    "10": 1026,
    "11": 1078,
    "12": 1130
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:course-chapters": {
  "sweet": 7,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 340/477/613/749/886/1022/1158/1294/1431/1567/1703/1840px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 4,
   "hard": 4,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 44px／手機 44px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 340,
    "2": 477,
    "3": 613,
    "4": 749,
    "5": 886,
    "6": 1022,
    "7": 1158,
    "8": 1294,
    "9": 1431,
    "10": 1567,
    "11": 1703,
    "12": 1840
   },
   "mobileHeights": {
    "1": 308,
    "2": 445,
    "3": 581,
    "4": 717,
    "5": 854,
    "6": 990,
    "7": 1126,
    "8": 1262,
    "9": 1399,
    "10": 1535,
    "11": 1671,
    "12": 1808
   },
   "itemW": 44,
   "mobileItemW": 44,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:download-list": {
  "sweet": 11,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 294/384/474/564/654/744/834/924/1014/1104/1194/1284/1374/1464/1554/1644/1734/1824/1914/2004/2094/2184/2274/2364px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 294,
    "2": 384,
    "3": 474,
    "4": 564,
    "5": 654,
    "6": 744,
    "7": 834,
    "8": 924,
    "9": 1014,
    "10": 1104,
    "11": 1194,
    "12": 1284,
    "13": 1374,
    "14": 1464,
    "15": 1554,
    "16": 1644,
    "17": 1734,
    "18": 1824,
    "19": 1914,
    "20": 2004,
    "21": 2094,
    "22": 2184,
    "23": 2274,
    "24": 2364
   },
   "mobileHeights": {
    "1": 308,
    "2": 446,
    "3": 607,
    "4": 721,
    "5": 834,
    "6": 972,
    "7": 1133,
    "8": 1247,
    "9": 1361,
    "10": 1499,
    "11": 1660,
    "12": 1774,
    "13": 1888,
    "14": 2025,
    "15": 2186,
    "16": 2300,
    "17": 2414,
    "18": 2552,
    "19": 2713,
    "20": 2827,
    "21": 2941,
    "22": 3078,
    "23": 3240,
    "24": 3353
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:social-links": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 282/282/282/372/372/372/462/462/462/552/552/552px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 272px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 282,
    "2": 282,
    "3": 282,
    "4": 372,
    "5": 372,
    "6": 372,
    "7": 462,
    "8": 462,
    "9": 462,
    "10": 552,
    "11": 552,
    "12": 552
   },
   "mobileHeights": {
    "1": 250,
    "2": 340,
    "3": 430,
    "4": 520,
    "5": 610,
    "6": 700,
    "7": 790,
    "8": 880,
    "9": 970,
    "10": 1060,
    "11": 1150,
    "12": 1240
   },
   "itemW": 272,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:logo-wall"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:logo-wall（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:coupon-code": {
  "sweet": 6,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 449/449/708/708/967/967/1226/1226/1485/1485/1743/1743px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 413px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 449,
    "2": 449,
    "3": 708,
    "4": 708,
    "5": 967,
    "6": 967,
    "7": 1226,
    "8": 1226,
    "9": 1485,
    "10": 1485,
    "11": 1743,
    "12": 1743
   },
   "mobileHeights": {
    "1": 439,
    "2": 698,
    "3": 957,
    "4": 1216,
    "5": 1475,
    "6": 1734,
    "7": 1992,
    "8": 2251,
    "9": 2510,
    "10": 2769,
    "11": 3028,
    "12": 3287
   },
   "itemW": 413,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:lucky-draw": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 417/417/417/507/507/507/597/597/597/687/687/687px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 272px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 417,
    "2": 417,
    "3": 417,
    "4": 507,
    "5": 507,
    "6": 507,
    "7": 597,
    "8": 597,
    "9": 597,
    "10": 687,
    "11": 687,
    "12": 687
   },
   "mobileHeights": {
    "1": 407,
    "2": 497,
    "3": 587,
    "4": 677,
    "5": 767,
    "6": 857,
    "7": 947,
    "8": 1037,
    "9": 1127,
    "10": 1217,
    "11": 1307,
    "12": 1397
   },
   "itemW": 272,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:member-tiers": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 447/447/447/659/659/659/871/871/871/1083/1083/1083/1295/1295/1295/1507/1507/1507/1719/1719/1719/1931/1931/1931px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 447,
    "2": 447,
    "3": 447,
    "4": 659,
    "5": 659,
    "6": 659,
    "7": 871,
    "8": 871,
    "9": 871,
    "10": 1083,
    "11": 1083,
    "12": 1083,
    "13": 1295,
    "14": 1295,
    "15": 1295,
    "16": 1507,
    "17": 1507,
    "18": 1507,
    "19": 1719,
    "20": 1719,
    "21": 1719,
    "22": 1931,
    "23": 1931,
    "24": 1931
   },
   "mobileHeights": {
    "1": 473,
    "2": 685,
    "3": 897,
    "4": 1109,
    "5": 1320,
    "6": 1532,
    "7": 1744,
    "8": 1956,
    "9": 2168,
    "10": 2380,
    "11": 2592,
    "12": 2804,
    "13": 3016,
    "14": 3228,
    "15": 3440,
    "16": 3652,
    "17": 3864,
    "18": 4076,
    "19": 4288,
    "20": 4500,
    "21": 4712,
    "22": 4924,
    "23": 5136,
    "24": 5348
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:store-inventory": {
  "sweet": 10,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 295/387/478/570/661/752/844/935/1026/1118/1209/1301/1392/1483/1575/1666/1757/1849/1940/2032/2123/2214/2306/2397px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 387,
    "3": 478,
    "4": 570,
    "5": 661,
    "6": 752,
    "7": 844,
    "8": 935,
    "9": 1026,
    "10": 1118,
    "11": 1209,
    "12": 1301,
    "13": 1392,
    "14": 1483,
    "15": 1575,
    "16": 1666,
    "17": 1757,
    "18": 1849,
    "19": 1940,
    "20": 2032,
    "21": 2123,
    "22": 2214,
    "23": 2306,
    "24": 2397
   },
   "mobileHeights": {
    "1": 304,
    "2": 414,
    "3": 524,
    "4": 633,
    "5": 743,
    "6": 853,
    "7": 963,
    "8": 1072,
    "9": 1182,
    "10": 1292,
    "11": 1402,
    "12": 1512,
    "13": 1621,
    "14": 1731,
    "15": 1841,
    "16": 1951,
    "17": 2060,
    "18": 2170,
    "19": 2280,
    "20": 2390,
    "21": 2500,
    "22": 2609,
    "23": 2719,
    "24": 2829
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:order-summary-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:order-summary-bar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:event-roster": {
  "sweet": 18,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 304/356/408/460/512/564/616/668/720/772/824/876/928/980/1032/1084/1136/1188/1240/1292px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 304,
    "2": 356,
    "3": 408,
    "4": 460,
    "5": 512,
    "6": 564,
    "7": 616,
    "8": 668,
    "9": 720,
    "10": 772,
    "11": 824,
    "12": 876,
    "13": 928,
    "14": 980,
    "15": 1032,
    "16": 1084,
    "17": 1136,
    "18": 1188,
    "19": 1240,
    "20": 1292
   },
   "mobileHeights": {
    "1": 308,
    "2": 374,
    "3": 440,
    "4": 505,
    "5": 557,
    "6": 623,
    "7": 689,
    "8": 755,
    "9": 820,
    "10": 886,
    "11": 938,
    "12": 1004,
    "13": 1070,
    "14": 1136,
    "15": 1201,
    "16": 1267,
    "17": 1319,
    "18": 1385,
    "19": 1451,
    "20": 1516
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:type-specimen": {
  "sweet": 8,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 366/466/583/695/807/941/1041/1159/1270/1382/1517/1617px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 366,
    "2": 466,
    "3": 583,
    "4": 695,
    "5": 807,
    "6": 941,
    "7": 1041,
    "8": 1159,
    "9": 1270,
    "10": 1382,
    "11": 1517,
    "12": 1617
   },
   "mobileHeights": {
    "1": 414,
    "2": 537,
    "3": 655,
    "4": 766,
    "5": 878,
    "6": 1071,
    "7": 1194,
    "8": 1311,
    "9": 1423,
    "10": 1534,
    "11": 1727,
    "12": 1850
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:weather-card": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 397/420/420/617/617/617/814/814/814/1010/1010/1010px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 397,
    "2": 420,
    "3": 420,
    "4": 617,
    "5": 617,
    "6": 617,
    "7": 814,
    "8": 814,
    "9": 814,
    "10": 1010,
    "11": 1010,
    "12": 1010
   },
   "mobileHeights": {
    "1": 402,
    "2": 590,
    "3": 777,
    "4": 965,
    "5": 1153,
    "6": 1341,
    "7": 1528,
    "8": 1716,
    "9": 1904,
    "10": 2092,
    "11": 2280,
    "12": 2467
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:unit-converter": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 496/496/496/496/496/496/496/496/496/496/496/496px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 560px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 496,
    "2": 496,
    "3": 496,
    "4": 496,
    "5": 496,
    "6": 496,
    "7": 496,
    "8": 496,
    "9": 496,
    "10": 496,
    "11": 496,
    "12": 496
   },
   "mobileHeights": {
    "1": 487,
    "2": 487,
    "3": 487,
    "4": 487,
    "5": 487,
    "6": 487,
    "7": 487,
    "8": 487,
    "9": 487,
    "10": 487,
    "11": 487,
    "12": 487
   },
   "itemW": 560,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:pomodoro-timer": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 491/491/491/491/491/491/491/491/491/491/491/491px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 491,
    "2": 491,
    "3": 491,
    "4": 491,
    "5": 491,
    "6": 491,
    "7": 491,
    "8": 491,
    "9": 491,
    "10": 491,
    "11": 491,
    "12": 491
   },
   "mobileHeights": {
    "1": 463,
    "2": 463,
    "3": 463,
    "4": 463,
    "5": 463,
    "6": 463,
    "7": 463,
    "8": 463,
    "9": 463,
    "10": 463,
    "11": 463,
    "12": 463
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:password-tool": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 526/526/526/526/526/526/526/526/526/526/526/526px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 526,
    "2": 526,
    "3": 526,
    "4": 526,
    "5": 526,
    "6": 526,
    "7": 526,
    "8": 526,
    "9": 526,
    "10": 526,
    "11": 526,
    "12": 526
   },
   "mobileHeights": {
    "1": 516,
    "2": 516,
    "3": 516,
    "4": 516,
    "5": 516,
    "6": 516,
    "7": 516,
    "8": 516,
    "9": 516,
    "10": 516,
    "11": 516,
    "12": 516
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:qr-display": {
  "sweet": 6,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 560/560/649/1080/1107/1107/1539/1566/1566/1997/2024/2024px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 560,
    "2": 560,
    "3": 649,
    "4": 1080,
    "5": 1107,
    "6": 1107,
    "7": 1539,
    "8": 1566,
    "9": 1566,
    "10": 1997,
    "11": 2024,
    "12": 2024
   },
   "mobileHeights": {
    "1": 584,
    "2": 1016,
    "3": 1410,
    "4": 1814,
    "5": 2246,
    "6": 2640,
    "7": 3044,
    "8": 3475,
    "9": 3869,
    "10": 4274,
    "11": 4705,
    "12": 5099
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:calendar-month": {
  "sweet": 9,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 718/766/814/863/911/959/1022/1085/1148/1211/1259/1323px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 4,
   "hard": 14,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 115px／手機 43px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 718,
    "2": 766,
    "3": 814,
    "4": 863,
    "5": 911,
    "6": 959,
    "7": 1022,
    "8": 1085,
    "9": 1148,
    "10": 1211,
    "11": 1259,
    "12": 1323
   },
   "mobileHeights": {
    "1": 643,
    "2": 785,
    "3": 909,
    "4": 1033,
    "5": 1113,
    "6": 1236,
    "7": 1358,
    "8": 1517,
    "9": 1658,
    "10": 1798,
    "11": 1878,
    "12": 2019
   },
   "itemW": 115,
   "mobileItemW": 43,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-chart"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-chart（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:breadcrumb-nav": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 64/68/68/68/68/68/68/68/68/68/68/116px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 64,
    "2": 68,
    "3": 68,
    "4": 68,
    "5": 68,
    "6": 68,
    "7": 68,
    "8": 68,
    "9": 68,
    "10": 68,
    "11": 68,
    "12": 116
   },
   "mobileHeights": {
    "1": 64,
    "2": 68,
    "3": 68,
    "4": 68,
    "5": 68,
    "6": 116,
    "7": 116,
    "8": 120,
    "9": 168,
    "10": 168,
    "11": 172,
    "12": 220
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:tabs-panel": {
  "sweet": 6,
  "soft": 6,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..6 高度 377/377/377/377/377/377px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 377,
    "2": 377,
    "3": 377,
    "4": 377,
    "5": 377,
    "6": 377
   },
   "mobileHeights": {
    "1": 419,
    "2": 419,
    "3": 419,
    "4": 419,
    "5": 473,
    "6": 473
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sidebar-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sidebar-nav（目標 hard 12＞來源 6 校準實查 E3、語意選擇 E4）"
 },
 "web:carousel": {
  "sweet": 5,
  "soft": 5,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..5 高度 859/859/859/859/859px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 859,
    "2": 859,
    "3": 859,
    "4": 859,
    "5": 859
   },
   "mobileHeights": {
    "1": 582,
    "2": 582,
    "3": 582,
    "4": 582,
    "5": 582
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（目標 hard 24＞來源 5 校準實查 E3、語意選擇 E4）"
 },
 "web:share-actions": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 285/285/285/285/285/285/285/285/285/285/285/285/285/285/285/285/285/285/285/285px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 285,
    "2": 285,
    "3": 285,
    "4": 285,
    "5": 285,
    "6": 285,
    "7": 285,
    "8": 285,
    "9": 285,
    "10": 285,
    "11": 285,
    "12": 285,
    "13": 285,
    "14": 285,
    "15": 285,
    "16": 285,
    "17": 285,
    "18": 285,
    "19": 285,
    "20": 285
   },
   "mobileHeights": {
    "1": 275,
    "2": 275,
    "3": 275,
    "4": 275,
    "5": 275,
    "6": 275,
    "7": 275,
    "8": 275,
    "9": 275,
    "10": 275,
    "11": 275,
    "12": 275,
    "13": 275,
    "14": 275,
    "15": 275,
    "16": 275,
    "17": 275,
    "18": 275,
    "19": 275,
    "20": 275
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:related-articles": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 334/362/418/645/645/645/873/873/873/1100/1100/1100px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 334,
    "2": 362,
    "3": 418,
    "4": 645,
    "5": 645,
    "6": 645,
    "7": 873,
    "8": 873,
    "9": 873,
    "10": 1100,
    "11": 1100,
    "12": 1100
   },
   "mobileHeights": {
    "1": 380,
    "2": 551,
    "3": 723,
    "4": 895,
    "5": 1094,
    "6": 1266,
    "7": 1438,
    "8": 1609,
    "9": 1809,
    "10": 1981,
    "11": 2152,
    "12": 2324
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:author-card": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 321/321/321/321/321/321/321/321/321/321/321/321px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 321,
    "2": 321,
    "3": 321,
    "4": 321,
    "5": 321,
    "6": 321,
    "7": 321,
    "8": 321,
    "9": 321,
    "10": 321,
    "11": 321,
    "12": 321
   },
   "mobileHeights": {
    "1": 466,
    "2": 466,
    "3": 466,
    "4": 466,
    "5": 466,
    "6": 466,
    "7": 466,
    "8": 466,
    "9": 466,
    "10": 466,
    "11": 466,
    "12": 466
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:sidebar-nav": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 224/244/288/376/420/464/508/552/596/640/684/728px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 552px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 224,
    "2": 244,
    "3": 288,
    "4": 376,
    "5": 420,
    "6": 464,
    "7": 508,
    "8": 552,
    "9": 596,
    "10": 640,
    "11": 684,
    "12": 728
   },
   "mobileHeights": {
    "1": 354,
    "2": 398,
    "3": 442,
    "4": 530,
    "5": 574,
    "6": 618,
    "7": 662,
    "8": 706,
    "9": 750,
    "10": 794,
    "11": 838,
    "12": 882
   },
   "itemW": 552,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:back-to-top": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 180/180/180/180/180/180/180/180/180/180/180/180px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 180,
    "2": 180,
    "3": 180,
    "4": 180,
    "5": 180,
    "6": 180,
    "7": 180,
    "8": 180,
    "9": 180,
    "10": 180,
    "11": 180,
    "12": 180
   },
   "mobileHeights": {
    "1": 192,
    "2": 192,
    "3": 192,
    "4": 192,
    "5": 192,
    "6": 192,
    "7": 192,
    "8": 192,
    "9": 192,
    "10": 192,
    "11": 192,
    "12": 192
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:filter-sidebar": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 574/620/666/712/712/712/840/840/999/999/1158/1158/1317/1317/1476/1476/1635/1635/1794/1794/1953/1953/2112/2112px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 281px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 574,
    "2": 620,
    "3": 666,
    "4": 712,
    "5": 712,
    "6": 712,
    "7": 840,
    "8": 840,
    "9": 999,
    "10": 999,
    "11": 1158,
    "12": 1158,
    "13": 1317,
    "14": 1317,
    "15": 1476,
    "16": 1476,
    "17": 1635,
    "18": 1635,
    "19": 1794,
    "20": 1794,
    "21": 1953,
    "22": 1953,
    "23": 2112,
    "24": 2112
   },
   "mobileHeights": {
    "1": 749,
    "2": 954,
    "3": 1159,
    "4": 1364,
    "5": 1523,
    "6": 1682,
    "7": 1841,
    "8": 2000,
    "9": 2159,
    "10": 2318,
    "11": 2477,
    "12": 2636,
    "13": 2795,
    "14": 2954,
    "15": 3113,
    "16": 3272,
    "17": 3430,
    "18": 3589,
    "19": 3748,
    "20": 3907,
    "21": 4066,
    "22": 4225,
    "23": 4384,
    "24": 4543
   },
   "itemW": 281,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:wishlist-grid": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 455/455/455/666/666/666/877/877/877/1088/1088/1088/1299/1299/1299/1510/1510/1510/1721/1721/1721/1932/1932/1932px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 455,
    "2": 455,
    "3": 455,
    "4": 666,
    "5": 666,
    "6": 666,
    "7": 877,
    "8": 877,
    "9": 877,
    "10": 1088,
    "11": 1088,
    "12": 1088,
    "13": 1299,
    "14": 1299,
    "15": 1299,
    "16": 1510,
    "17": 1510,
    "18": 1510,
    "19": 1721,
    "20": 1721,
    "21": 1721,
    "22": 1932,
    "23": 1932,
    "24": 1932
   },
   "mobileHeights": {
    "1": 445,
    "2": 656,
    "3": 867,
    "4": 1078,
    "5": 1289,
    "6": 1500,
    "7": 1711,
    "8": 1922,
    "9": 2133,
    "10": 2344,
    "11": 2555,
    "12": 2766,
    "13": 2977,
    "14": 3188,
    "15": 3399,
    "16": 3610,
    "17": 3821,
    "18": 4032,
    "19": 4243,
    "20": 4454,
    "21": 4665,
    "22": 4876,
    "23": 5087,
    "24": 5298
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:quick-view": {
  "sweet": 6,
  "soft": 15,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 1001/680/600/993/1020/1020/1413/1413/1440/1860/1860/1860/2279/2279/2279/2673/2699/2699/3093/3093/3119/3539/3539/3539px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 1001,
    "2": 680,
    "3": 600,
    "4": 993,
    "5": 1020,
    "6": 1020,
    "7": 1413,
    "8": 1413,
    "9": 1440,
    "10": 1860,
    "11": 1860,
    "12": 1860,
    "13": 2279,
    "14": 2279,
    "15": 2279,
    "16": 2673,
    "17": 2699,
    "18": 2699,
    "19": 3093,
    "20": 3093,
    "21": 3119,
    "22": 3539,
    "23": 3539,
    "24": 3539
   },
   "mobileHeights": {
    "1": 612,
    "2": 1054,
    "3": 1495,
    "4": 1937,
    "5": 2379,
    "6": 2821,
    "7": 3262,
    "8": 3704,
    "9": 4146,
    "10": 4588,
    "11": 5029,
    "12": 5471,
    "13": 5913,
    "14": 6354,
    "15": 6796,
    "16": 7238,
    "17": 7680,
    "18": 8121,
    "19": 8563,
    "20": 9005,
    "21": 9447,
    "22": 9888,
    "23": 10330,
    "24": 10772
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:before-after": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739/739px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 739,
    "2": 739,
    "3": 739,
    "4": 739,
    "5": 739,
    "6": 739,
    "7": 739,
    "8": 739,
    "9": 739,
    "10": 739,
    "11": 739,
    "12": 739,
    "13": 739,
    "14": 739,
    "15": 739,
    "16": 739,
    "17": 739,
    "18": 739,
    "19": 739,
    "20": 739,
    "21": 739,
    "22": 739,
    "23": 739,
    "24": 739
   },
   "mobileHeights": {
    "1": 563,
    "2": 563,
    "3": 563,
    "4": 563,
    "5": 563,
    "6": 563,
    "7": 563,
    "8": 563,
    "9": 563,
    "10": 563,
    "11": 563,
    "12": 563,
    "13": 563,
    "14": 563,
    "15": 563,
    "16": 563,
    "17": 563,
    "18": 563,
    "19": 563,
    "20": 563,
    "21": 563,
    "22": 563,
    "23": 563,
    "24": 563
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:recent-viewed": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 467/467/467/688/688/688/909/909/909/1130/1130/1130/1351/1351/1351/1573/1573/1573/1794/1794/1794/2015/2015/2015px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 467,
    "2": 467,
    "3": 467,
    "4": 688,
    "5": 688,
    "6": 688,
    "7": 909,
    "8": 909,
    "9": 909,
    "10": 1130,
    "11": 1130,
    "12": 1130,
    "13": 1351,
    "14": 1351,
    "15": 1351,
    "16": 1573,
    "17": 1573,
    "18": 1573,
    "19": 1794,
    "20": 1794,
    "21": 1794,
    "22": 2015,
    "23": 2015,
    "24": 2015
   },
   "mobileHeights": {
    "1": 457,
    "2": 678,
    "3": 899,
    "4": 1121,
    "5": 1342,
    "6": 1563,
    "7": 1784,
    "8": 2005,
    "9": 2226,
    "10": 2447,
    "11": 2668,
    "12": 2889,
    "13": 3110,
    "14": 3331,
    "15": 3552,
    "16": 3773,
    "17": 3995,
    "18": 4216,
    "19": 4437,
    "20": 4658,
    "21": 4879,
    "22": 5100,
    "23": 5321,
    "24": 5542
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:suggest": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 381/381/381/381/381/381/381/381/381/381/381/435px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 381,
    "2": 381,
    "3": 381,
    "4": 381,
    "5": 381,
    "6": 381,
    "7": 381,
    "8": 381,
    "9": 381,
    "10": 381,
    "11": 381,
    "12": 435
   },
   "mobileHeights": {
    "1": 371,
    "2": 371,
    "3": 425,
    "4": 425,
    "5": 425,
    "6": 425,
    "7": 425,
    "8": 479,
    "9": 479,
    "10": 479,
    "11": 479,
    "12": 479
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:font-size-switcher": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 367/367/367/367/367/367/367/367/367/367/367/367px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 367,
    "2": 367,
    "3": 367,
    "4": 367,
    "5": 367,
    "6": 367,
    "7": 367,
    "8": 367,
    "9": 367,
    "10": 367,
    "11": 367,
    "12": 367
   },
   "mobileHeights": {
    "1": 474,
    "2": 474,
    "3": 474,
    "4": 474,
    "5": 474,
    "6": 474,
    "7": 474,
    "8": 474,
    "9": 474,
    "10": 474,
    "11": 474,
    "12": 474
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:marquee-notice": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 264/264/279/279/279/279/279/279/279/279/279/279px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 264,
    "2": 264,
    "3": 279,
    "4": 279,
    "5": 279,
    "6": 279,
    "7": 279,
    "8": 279,
    "9": 279,
    "10": 279,
    "11": 279,
    "12": 279
   },
   "mobileHeights": {
    "1": 269,
    "2": 269,
    "3": 269,
    "4": 269,
    "5": 269,
    "6": 269,
    "7": 269,
    "8": 269,
    "9": 269,
    "10": 269,
    "11": 269,
    "12": 269
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:stock-badge"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:stock-badge（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:hotspot-image": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729/729px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 729,
    "2": 729,
    "3": 729,
    "4": 729,
    "5": 729,
    "6": 729,
    "7": 729,
    "8": 729,
    "9": 729,
    "10": 729,
    "11": 729,
    "12": 729,
    "13": 729,
    "14": 729,
    "15": 729,
    "16": 729,
    "17": 729,
    "18": 729,
    "19": 729,
    "20": 729,
    "21": 729,
    "22": 729,
    "23": 729,
    "24": 729
   },
   "mobileHeights": {
    "1": 498,
    "2": 498,
    "3": 498,
    "4": 498,
    "5": 498,
    "6": 498,
    "7": 498,
    "8": 498,
    "9": 498,
    "10": 498,
    "11": 498,
    "12": 498,
    "13": 498,
    "14": 498,
    "15": 498,
    "16": 498,
    "17": 498,
    "18": 498,
    "19": 498,
    "20": 498,
    "21": 498,
    "22": 498,
    "23": 498,
    "24": 498
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:notification-center": {
  "sweet": 6,
  "soft": 15,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 394/529/665/800/936/1072/1207/1343/1478/1614/1749/1885/2021/2156/2292/2427/2563/2699/2834/2970px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 394,
    "2": 529,
    "3": 665,
    "4": 800,
    "5": 936,
    "6": 1072,
    "7": 1207,
    "8": 1343,
    "9": 1478,
    "10": 1614,
    "11": 1749,
    "12": 1885,
    "13": 2021,
    "14": 2156,
    "15": 2292,
    "16": 2427,
    "17": 2563,
    "18": 2699,
    "19": 2834,
    "20": 2970
   },
   "mobileHeights": {
    "1": 549,
    "2": 795,
    "3": 1041,
    "4": 1287,
    "5": 1588,
    "6": 1834,
    "7": 2080,
    "8": 2326,
    "9": 2627,
    "10": 2873,
    "11": 3119,
    "12": 3365,
    "13": 3667,
    "14": 3913,
    "15": 4158,
    "16": 4404,
    "17": 4706,
    "18": 4952,
    "19": 5198,
    "20": 5444
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:cart-drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:cart-drawer（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:checkout-steps": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 401/427/454/480/506/772/772/772/799/799/1065/1065/1091/1091/1091/1331/1383/1383/1383/1383/1676/1676/1676/1676px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 18,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 157px／手機 161px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 401,
    "2": 427,
    "3": 454,
    "4": 480,
    "5": 506,
    "6": 772,
    "7": 772,
    "8": 772,
    "9": 799,
    "10": 799,
    "11": 1065,
    "12": 1065,
    "13": 1091,
    "14": 1091,
    "15": 1091,
    "16": 1331,
    "17": 1383,
    "18": 1383,
    "19": 1383,
    "20": 1383,
    "21": 1676,
    "22": 1676,
    "23": 1676,
    "24": 1676
   },
   "mobileHeights": {
    "1": 417,
    "2": 497,
    "3": 762,
    "4": 762,
    "5": 1055,
    "6": 1055,
    "7": 1321,
    "8": 1321,
    "9": 1613,
    "10": 1613,
    "11": 1879,
    "12": 1879,
    "13": 2171,
    "14": 2171,
    "15": 2437,
    "16": 2437,
    "17": 2730,
    "18": 2730,
    "19": 2996,
    "20": 2996,
    "21": 3288,
    "22": 3288,
    "23": 3554,
    "24": 3554
   },
   "itemW": 157,
   "mobileItemW": 161,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:order-tracking": {
  "sweet": 8,
  "soft": 19,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 360/473/586/698/811/924/1037/1150/1262/1375/1488/1601/1713/1826/1939/2052/2165/2277/2390/2503/2616/2728/2841/2954px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 360,
    "2": 473,
    "3": 586,
    "4": 698,
    "5": 811,
    "6": 924,
    "7": 1037,
    "8": 1150,
    "9": 1262,
    "10": 1375,
    "11": 1488,
    "12": 1601,
    "13": 1713,
    "14": 1826,
    "15": 1939,
    "16": 2052,
    "17": 2165,
    "18": 2277,
    "19": 2390,
    "20": 2503,
    "21": 2616,
    "22": 2728,
    "23": 2841,
    "24": 2954
   },
   "mobileHeights": {
    "1": 407,
    "2": 520,
    "3": 633,
    "4": 746,
    "5": 859,
    "6": 971,
    "7": 1084,
    "8": 1197,
    "9": 1310,
    "10": 1422,
    "11": 1535,
    "12": 1648,
    "13": 1761,
    "14": 1874,
    "15": 1986,
    "16": 2099,
    "17": 2212,
    "18": 2325,
    "19": 2438,
    "20": 2550,
    "21": 2663,
    "22": 2776,
    "23": 2889,
    "24": 3001
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:support-chat": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 581/581/581/581/635/635/635/635/689/689/689/689/743/743/743/743/797/797/797/797px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 14,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 654px／手機 224px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 581,
    "2": 581,
    "3": 581,
    "4": 581,
    "5": 635,
    "6": 635,
    "7": 635,
    "8": 635,
    "9": 689,
    "10": 689,
    "11": 689,
    "12": 689,
    "13": 743,
    "14": 743,
    "15": 743,
    "16": 743,
    "17": 797,
    "18": 797,
    "19": 797,
    "20": 797
   },
   "mobileHeights": {
    "1": 777,
    "2": 831,
    "3": 885,
    "4": 939,
    "5": 993,
    "6": 1047,
    "7": 1101,
    "8": 1155,
    "9": 1209,
    "10": 1263,
    "11": 1317,
    "12": 1371,
    "13": 1425,
    "14": 1479,
    "15": 1533,
    "16": 1587,
    "17": 1641,
    "18": 1695,
    "19": 1749,
    "20": 1803
   },
   "itemW": 654,
   "mobileItemW": 224,
   "overflowAt": []
  },
  "escalateTo": [
   "web:cart-drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:cart-drawer（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:file-upload": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 537/537/537/537/537/537/537/537/537/537/537/537/537/537/537/537/537/537/537/537px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 19,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 796px／手機 315px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 537,
    "2": 537,
    "3": 537,
    "4": 537,
    "5": 537,
    "6": 537,
    "7": 537,
    "8": 537,
    "9": 537,
    "10": 537,
    "11": 537,
    "12": 537,
    "13": 537,
    "14": 537,
    "15": 537,
    "16": 537,
    "17": 537,
    "18": 537,
    "19": 537,
    "20": 537
   },
   "mobileHeights": {
    "1": 577,
    "2": 577,
    "3": 577,
    "4": 577,
    "5": 577,
    "6": 577,
    "7": 577,
    "8": 577,
    "9": 577,
    "10": 577,
    "11": 577,
    "12": 577,
    "13": 577,
    "14": 577,
    "15": 577,
    "16": 577,
    "17": 577,
    "18": 577,
    "19": 577,
    "20": 577
   },
   "itemW": 796,
   "mobileItemW": 315,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:member-center": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 492/492/519/717/717/717/915/915/915/1113/1113/1113/1310/1310/1310/1508/1508/1508/1706/1706/1706/1904/1904/1904px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 492,
    "2": 492,
    "3": 519,
    "4": 717,
    "5": 717,
    "6": 717,
    "7": 915,
    "8": 915,
    "9": 915,
    "10": 1113,
    "11": 1113,
    "12": 1113,
    "13": 1310,
    "14": 1310,
    "15": 1310,
    "16": 1508,
    "17": 1508,
    "18": 1508,
    "19": 1706,
    "20": 1706,
    "21": 1706,
    "22": 1904,
    "23": 1904,
    "24": 1904
   },
   "mobileHeights": {
    "1": 656,
    "2": 854,
    "3": 1051,
    "4": 1249,
    "5": 1447,
    "6": 1645,
    "7": 1842,
    "8": 2040,
    "9": 2238,
    "10": 2436,
    "11": 2633,
    "12": 2831,
    "13": 3029,
    "14": 3227,
    "15": 3424,
    "16": 3622,
    "17": 3820,
    "18": 4018,
    "19": 4215,
    "20": 4413,
    "21": 4611,
    "22": 4809,
    "23": 5006,
    "24": 5204
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:badge-wall": {
  "sweet": 9,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 468/480/507/767/767/779/1039/1039/1039/1310/1310/1310px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 468,
    "2": 480,
    "3": 507,
    "4": 767,
    "5": 767,
    "6": 779,
    "7": 1039,
    "8": 1039,
    "9": 1039,
    "10": 1310,
    "11": 1310,
    "12": 1310
   },
   "mobileHeights": {
    "1": 485,
    "2": 730,
    "3": 990,
    "4": 1249,
    "5": 1509,
    "6": 1754,
    "7": 2013,
    "8": 2273,
    "9": 2533,
    "10": 2778,
    "11": 3037,
    "12": 3297
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:logo-wall"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:logo-wall（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:signature-pad": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 712/712/712/712/712/712/712/712/712/712/712/712/712/712/712/712/712/712/712/712px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 420px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 712,
    "2": 712,
    "3": 712,
    "4": 712,
    "5": 712,
    "6": 712,
    "7": 712,
    "8": 712,
    "9": 712,
    "10": 712,
    "11": 712,
    "12": 712,
    "13": 712,
    "14": 712,
    "15": 712,
    "16": 712,
    "17": 712,
    "18": 712,
    "19": 712,
    "20": 712
   },
   "mobileHeights": {
    "1": 612,
    "2": 612,
    "3": 612,
    "4": 612,
    "5": 612,
    "6": 612,
    "7": 612,
    "8": 612,
    "9": 612,
    "10": 612,
    "11": 612,
    "12": 612,
    "13": 612,
    "14": 612,
    "15": 612,
    "16": 612,
    "17": 612,
    "18": 612,
    "19": 612,
    "20": 612
   },
   "itemW": 420,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:legal-page": {
  "sweet": 5,
  "soft": 11,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 469/650/831/1013/1163/1345/1526/1707/1889/2040/2221/2402px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 16,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 776px／手機 271px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 469,
    "2": 650,
    "3": 831,
    "4": 1013,
    "5": 1163,
    "6": 1345,
    "7": 1526,
    "8": 1707,
    "9": 1889,
    "10": 2040,
    "11": 2221,
    "12": 2402
   },
   "mobileHeights": {
    "1": 489,
    "2": 701,
    "3": 912,
    "4": 1124,
    "5": 1306,
    "6": 1517,
    "7": 1729,
    "8": 1941,
    "9": 2152,
    "10": 2334,
    "11": 2545,
    "12": 2757
   },
   "itemW": 776,
   "mobileItemW": 271,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:booking-calendar": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 528/590/590/590/590/590/652/714/714/714/714/714/776/838/838/838/838/838/900/962px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 18,
   "hard": 28,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 237px／手機 301px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 528,
    "2": 590,
    "3": 590,
    "4": 590,
    "5": 590,
    "6": 590,
    "7": 652,
    "8": 714,
    "9": 714,
    "10": 714,
    "11": 714,
    "12": 714,
    "13": 776,
    "14": 838,
    "15": 838,
    "16": 838,
    "17": 838,
    "18": 838,
    "19": 900,
    "20": 962
   },
   "mobileHeights": {
    "1": 708,
    "2": 770,
    "3": 910,
    "4": 972,
    "5": 1111,
    "6": 1173,
    "7": 1235,
    "8": 1297,
    "9": 1359,
    "10": 1421,
    "11": 1483,
    "12": 1545,
    "13": 1607,
    "14": 1669,
    "15": 1731,
    "16": 1793,
    "17": 1855,
    "18": 1917,
    "19": 1979,
    "20": 2041
   },
   "itemW": 237,
   "mobileItemW": 301,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:points-redeem": {
  "sweet": 9,
  "soft": 21,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 562/562/589/881/881/881/1174/1174/1174/1467/1467/1467/1759/1759/1759/2052/2052/2052/2344/2344/2344/2637/2637/2637px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 562,
    "2": 562,
    "3": 589,
    "4": 881,
    "5": 881,
    "6": 881,
    "7": 1174,
    "8": 1174,
    "9": 1174,
    "10": 1467,
    "11": 1467,
    "12": 1467,
    "13": 1759,
    "14": 1759,
    "15": 1759,
    "16": 2052,
    "17": 2052,
    "18": 2052,
    "19": 2344,
    "20": 2344,
    "21": 2344,
    "22": 2637,
    "23": 2637,
    "24": 2637
   },
   "mobileHeights": {
    "1": 552,
    "2": 817,
    "3": 1110,
    "4": 1402,
    "5": 1668,
    "6": 1933,
    "7": 2225,
    "8": 2518,
    "9": 2783,
    "10": 3049,
    "11": 3341,
    "12": 3634,
    "13": 3899,
    "14": 4164,
    "15": 4457,
    "16": 4749,
    "17": 5015,
    "18": 5280,
    "19": 5573,
    "20": 5865,
    "21": 6131,
    "22": 6396,
    "23": 6688,
    "24": 6981
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:gift-card": {
  "sweet": 9,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 544/544/570/796/796/796/1022/1022/1022/1249/1249/1249/1475/1475/1475/1702/1702/1702/1928/1928/1928/2154/2154/2154px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 271px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 544,
    "2": 544,
    "3": 570,
    "4": 796,
    "5": 796,
    "6": 796,
    "7": 1022,
    "8": 1022,
    "9": 1022,
    "10": 1249,
    "11": 1249,
    "12": 1249,
    "13": 1475,
    "14": 1475,
    "15": 1475,
    "16": 1702,
    "17": 1702,
    "18": 1702,
    "19": 1928,
    "20": 1928,
    "21": 1928,
    "22": 2154,
    "23": 2154,
    "24": 2154
   },
   "mobileHeights": {
    "1": 728,
    "2": 955,
    "3": 1181,
    "4": 1407,
    "5": 1634,
    "6": 1860,
    "7": 2086,
    "8": 2313,
    "9": 2539,
    "10": 2765,
    "11": 2992,
    "12": 3218,
    "13": 3445,
    "14": 3671,
    "15": 3897,
    "16": 4124,
    "17": 4350,
    "18": 4576,
    "19": 4803,
    "20": 5029,
    "21": 5255,
    "22": 5482,
    "23": 5708,
    "24": 5934
   },
   "itemW": 271,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:address-book": {
  "sweet": 7,
  "soft": 16,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 371/504/636/769/902/1035/1168/1300/1433/1566/1699/1831/1964/2097/2230/2362/2495/2628/2761/2894px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 371,
    "2": 504,
    "3": 636,
    "4": 769,
    "5": 902,
    "6": 1035,
    "7": 1168,
    "8": 1300,
    "9": 1433,
    "10": 1566,
    "11": 1699,
    "12": 1831,
    "13": 1964,
    "14": 2097,
    "15": 2230,
    "16": 2362,
    "17": 2495,
    "18": 2628,
    "19": 2761,
    "20": 2894
   },
   "mobileHeights": {
    "1": 417,
    "2": 633,
    "3": 822,
    "4": 1011,
    "5": 1226,
    "6": 1415,
    "7": 1604,
    "8": 1820,
    "9": 2009,
    "10": 2198,
    "11": 2413,
    "12": 2602,
    "13": 2791,
    "14": 3007,
    "15": 3196,
    "16": 3384,
    "17": 3600,
    "18": 3789,
    "19": 3978,
    "20": 4194
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:invoice-lookup": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 341/341/341/341/341/341/341/341/341/341/341/341/341/341/341/341/341/341/341/341px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 44,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 364px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 341,
    "2": 341,
    "3": 341,
    "4": 341,
    "5": 341,
    "6": 341,
    "7": 341,
    "8": 341,
    "9": 341,
    "10": 341,
    "11": 341,
    "12": 341,
    "13": 341,
    "14": 341,
    "15": 341,
    "16": 341,
    "17": 341,
    "18": 341,
    "19": 341,
    "20": 341
   },
   "mobileHeights": {
    "1": 455,
    "2": 455,
    "3": 455,
    "4": 455,
    "5": 455,
    "6": 455,
    "7": 455,
    "8": 455,
    "9": 455,
    "10": 455,
    "11": 455,
    "12": 455,
    "13": 455,
    "14": 455,
    "15": 455,
    "16": 455,
    "17": 455,
    "18": 455,
    "19": 455,
    "20": 455
   },
   "itemW": 364,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:repair-tracking": {
  "sweet": 7,
  "soft": 17,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 389/532/644/757/870/1012/1154/1267/1380/1493/1635/1777/1890/2003/2115/2258/2400/2512/2625/2738/2880/3022/3135/3248px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 389,
    "2": 532,
    "3": 644,
    "4": 757,
    "5": 870,
    "6": 1012,
    "7": 1154,
    "8": 1267,
    "9": 1380,
    "10": 1493,
    "11": 1635,
    "12": 1777,
    "13": 1890,
    "14": 2003,
    "15": 2115,
    "16": 2258,
    "17": 2400,
    "18": 2512,
    "19": 2625,
    "20": 2738,
    "21": 2880,
    "22": 3022,
    "23": 3135,
    "24": 3248
   },
   "mobileHeights": {
    "1": 450,
    "2": 618,
    "3": 758,
    "4": 870,
    "5": 1010,
    "6": 1152,
    "7": 1320,
    "8": 1460,
    "9": 1572,
    "10": 1711,
    "11": 1854,
    "12": 2022,
    "13": 2161,
    "14": 2274,
    "15": 2413,
    "16": 2556,
    "17": 2724,
    "18": 2863,
    "19": 2976,
    "20": 3115,
    "21": 3257,
    "22": 3426,
    "23": 3565,
    "24": 3678
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:live-preview": {
  "sweet": 8,
  "soft": 23,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 549/632/716/799/883/967/1050/1134/1217/1301/1385/1468/1552/1635/1719/1802/1886/1970/2053/2137/2220/2304/2387/2471px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 549,
    "2": 632,
    "3": 716,
    "4": 799,
    "5": 883,
    "6": 967,
    "7": 1050,
    "8": 1134,
    "9": 1217,
    "10": 1301,
    "11": 1385,
    "12": 1468,
    "13": 1552,
    "14": 1635,
    "15": 1719,
    "16": 1802,
    "17": 1886,
    "18": 1970,
    "19": 2053,
    "20": 2137,
    "21": 2220,
    "22": 2304,
    "23": 2387,
    "24": 2471
   },
   "mobileHeights": {
    "1": 708,
    "2": 819,
    "3": 930,
    "4": 1041,
    "5": 1152,
    "6": 1263,
    "7": 1374,
    "8": 1485,
    "9": 1596,
    "10": 1707,
    "11": 1817,
    "12": 1928,
    "13": 2039,
    "14": 2150,
    "15": 2261,
    "16": 2372,
    "17": 2483,
    "18": 2594,
    "19": 2705,
    "20": 2816,
    "21": 2927,
    "22": 3038,
    "23": 3149,
    "24": 3260
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:course-playlist": {
  "sweet": 8,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 548/639/731/822/914/1005/1097/1189/1280/1372/1463/1555px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 548,
    "2": 639,
    "3": 731,
    "4": 822,
    "5": 914,
    "6": 1005,
    "7": 1097,
    "8": 1189,
    "9": 1280,
    "10": 1372,
    "11": 1463,
    "12": 1555
   },
   "mobileHeights": {
    "1": 587,
    "2": 678,
    "3": 797,
    "4": 889,
    "5": 980,
    "6": 1072,
    "7": 1164,
    "8": 1282,
    "9": 1374,
    "10": 1465,
    "11": 1557,
    "12": 1649
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:ticket-pass": {
  "sweet": 5,
  "soft": 11,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 458/637/815/994/1172/1351/1529/1708/1887/2065/2244/2422/2601/2779/2958/3137/3315/3494/3672/3851/4030/4208/4387/4565px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 458,
    "2": 637,
    "3": 815,
    "4": 994,
    "5": 1172,
    "6": 1351,
    "7": 1529,
    "8": 1708,
    "9": 1887,
    "10": 2065,
    "11": 2244,
    "12": 2422,
    "13": 2601,
    "14": 2779,
    "15": 2958,
    "16": 3137,
    "17": 3315,
    "18": 3494,
    "19": 3672,
    "20": 3851,
    "21": 4030,
    "22": 4208,
    "23": 4387,
    "24": 4565
   },
   "mobileHeights": {
    "1": 572,
    "2": 847,
    "3": 1123,
    "4": 1425,
    "5": 1701,
    "6": 1977,
    "7": 2279,
    "8": 2555,
    "9": 2831,
    "10": 3133,
    "11": 3408,
    "12": 3684,
    "13": 3986,
    "14": 4262,
    "15": 4538,
    "16": 4840,
    "17": 5116,
    "18": 5392,
    "19": 5694,
    "20": 5970,
    "21": 6245,
    "22": 6547,
    "23": 6823,
    "24": 7099
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:seat-picker": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 533/533/533/533/533/533/533/533/591/591/591/591/591/591/591/591/649/649/649/649/649/649/649/649px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 29,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 468px／手機 468px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 533,
    "2": 533,
    "3": 533,
    "4": 533,
    "5": 533,
    "6": 533,
    "7": 533,
    "8": 533,
    "9": 591,
    "10": 591,
    "11": 591,
    "12": 591,
    "13": 591,
    "14": 591,
    "15": 591,
    "16": 591,
    "17": 649,
    "18": 649,
    "19": 649,
    "20": 649,
    "21": 649,
    "22": 649,
    "23": 649,
    "24": 649
   },
   "mobileHeights": {
    "1": 523,
    "2": 523,
    "3": 523,
    "4": 523,
    "5": 523,
    "6": 538,
    "7": 538,
    "8": 538,
    "9": 596,
    "10": 596,
    "11": 596,
    "12": 596,
    "13": 596,
    "14": 596,
    "15": 596,
    "16": 596,
    "17": 654,
    "18": 654,
    "19": 654,
    "20": 654,
    "21": 654,
    "22": 654,
    "23": 654,
    "24": 654
   },
   "itemW": 468,
   "mobileItemW": 468,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:restaurant-menu": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 385/478/478/478/628/721/814/814/814/907/1000/1093/1093/1093/1186/1279/1372/1372/1372/1465/1558/1651/1651/1651px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 392px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 385,
    "2": 478,
    "3": 478,
    "4": 478,
    "5": 628,
    "6": 721,
    "7": 814,
    "8": 814,
    "9": 814,
    "10": 907,
    "11": 1000,
    "12": 1093,
    "13": 1093,
    "14": 1093,
    "15": 1186,
    "16": 1279,
    "17": 1372,
    "18": 1372,
    "19": 1372,
    "20": 1465,
    "21": 1558,
    "22": 1651,
    "23": 1651,
    "24": 1651
   },
   "mobileHeights": {
    "1": 375,
    "2": 468,
    "3": 618,
    "4": 711,
    "5": 862,
    "6": 955,
    "7": 1048,
    "8": 1141,
    "9": 1234,
    "10": 1327,
    "11": 1420,
    "12": 1513,
    "13": 1606,
    "14": 1699,
    "15": 1792,
    "16": 1885,
    "17": 1978,
    "18": 2071,
    "19": 2164,
    "20": 2257,
    "21": 2350,
    "22": 2443,
    "23": 2536,
    "24": 2629
   },
   "itemW": 392,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:room-booking": {
  "sweet": 4,
  "soft": 11,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 586/755/925/1094/1264/1433/1602/1772/1941/2110/2280/2449/2619/2788/2957/3127/3296/3466/3635/3804/3974/4143/4313/4482px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 586,
    "2": 755,
    "3": 925,
    "4": 1094,
    "5": 1264,
    "6": 1433,
    "7": 1602,
    "8": 1772,
    "9": 1941,
    "10": 2110,
    "11": 2280,
    "12": 2449,
    "13": 2619,
    "14": 2788,
    "15": 2957,
    "16": 3127,
    "17": 3296,
    "18": 3466,
    "19": 3635,
    "20": 3804,
    "21": 3974,
    "22": 4143,
    "23": 4313,
    "24": 4482
   },
   "mobileHeights": {
    "1": 831,
    "2": 1132,
    "3": 1434,
    "4": 1735,
    "5": 2036,
    "6": 2338,
    "7": 2639,
    "8": 2940,
    "9": 3241,
    "10": 3543,
    "11": 3844,
    "12": 4145,
    "13": 4446,
    "14": 4748,
    "15": 5049,
    "16": 5350,
    "17": 5651,
    "18": 5953,
    "19": 6254,
    "20": 6555,
    "21": 6857,
    "22": 7158,
    "23": 7459,
    "24": 7760
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:note-block": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 103/103/103/103/103/103/103/103/103/103/103/103px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 103,
    "2": 103,
    "3": 103,
    "4": 103,
    "5": 103,
    "6": 103,
    "7": 103,
    "8": 103,
    "9": 103,
    "10": 103,
    "11": 103,
    "12": 103
   },
   "mobileHeights": {
    "1": 180,
    "2": 180,
    "3": 180,
    "4": 180,
    "5": 180,
    "6": 180,
    "7": 180,
    "8": 180,
    "9": 180,
    "10": 180,
    "11": 180,
    "12": 180
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:list": {
  "sweet": 9,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 306/333/388/661/661/661/935/935/935/1208/1208/1208px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 32,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 264px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 306,
    "2": 333,
    "3": 388,
    "4": 661,
    "5": 661,
    "6": 661,
    "7": 935,
    "8": 935,
    "9": 935,
    "10": 1208,
    "11": 1208,
    "12": 1208
   },
   "mobileHeights": {
    "1": 328,
    "2": 575,
    "3": 821,
    "4": 1067,
    "5": 1314,
    "6": 1560,
    "7": 1806,
    "8": 2053,
    "9": 2299,
    "10": 2545,
    "11": 2792,
    "12": 3038
   },
   "itemW": 264,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:settings-panel": {
  "sweet": 9,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 295/367/494/565/718/846/917/1044/1115/1269/1396/1467/1594/1666/1819/1946/2017/2145/2216/2369px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 367,
    "3": 494,
    "4": 565,
    "5": 718,
    "6": 846,
    "7": 917,
    "8": 1044,
    "9": 1115,
    "10": 1269,
    "11": 1396,
    "12": 1467,
    "13": 1594,
    "14": 1666,
    "15": 1819,
    "16": 1946,
    "17": 2017,
    "18": 2145,
    "19": 2216,
    "20": 2369
   },
   "mobileHeights": {
    "1": 285,
    "2": 357,
    "3": 484,
    "4": 582,
    "5": 736,
    "6": 863,
    "7": 934,
    "8": 1061,
    "9": 1160,
    "10": 1313,
    "11": 1440,
    "12": 1512,
    "13": 1639,
    "14": 1737,
    "15": 1891,
    "16": 2018,
    "17": 2089,
    "18": 2216,
    "19": 2315,
    "20": 2468
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:toast-stack": {
  "sweet": 4,
  "soft": 4,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..4 高度 206/282/358/358px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 46,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 370px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 206,
    "2": 282,
    "3": 358,
    "4": 358
   },
   "mobileHeights": {
    "1": 208,
    "2": 294,
    "3": 370,
    "4": 370
   },
   "itemW": 370,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:message-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:message-list（目標 hard 12＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "web:icon-row": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 198/198/198/198/198/198/198/198/198/198/282/282px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 198,
    "2": 198,
    "3": 198,
    "4": 198,
    "5": 198,
    "6": 198,
    "7": 198,
    "8": 198,
    "9": 198,
    "10": 198,
    "11": 282,
    "12": 282
   },
   "mobileHeights": {
    "1": 200,
    "2": 200,
    "3": 200,
    "4": 200,
    "5": 284,
    "6": 284,
    "7": 284,
    "8": 284,
    "9": 368,
    "10": 368,
    "11": 368,
    "12": 368
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:message-list": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 195/267/340/413/485/558/631/704/776/849/922/994px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 195,
    "2": 267,
    "3": 340,
    "4": 413,
    "5": 485,
    "6": 558,
    "7": 631,
    "8": 704,
    "9": 776,
    "10": 849,
    "11": 922,
    "12": 994
   },
   "mobileHeights": {
    "1": 188,
    "2": 261,
    "3": 334,
    "4": 432,
    "5": 504,
    "6": 577,
    "7": 675,
    "8": 748,
    "9": 821,
    "10": 919,
    "11": 992,
    "12": 1064
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:site-header": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 135/135/135/135/135/135/135/135/135/135/135/135px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 135,
    "2": 135,
    "3": 135,
    "4": 135,
    "5": 135,
    "6": 135,
    "7": 135,
    "8": 135,
    "9": 135,
    "10": 135,
    "11": 135,
    "12": 135
   },
   "mobileHeights": {
    "1": 100,
    "2": 100,
    "3": 100,
    "4": 100,
    "5": 100,
    "6": 100,
    "7": 100,
    "8": 100,
    "9": 100,
    "10": 100,
    "11": 100,
    "12": 100
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:site-footer": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 408/408/408/408/618/618/618/618/827/827/827/827px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 24,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 195px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 408,
    "2": 408,
    "3": 408,
    "4": 408,
    "5": 618,
    "6": 618,
    "7": 618,
    "8": 618,
    "9": 827,
    "10": 827,
    "11": 827,
    "12": 827
   },
   "mobileHeights": {
    "1": 376,
    "2": 586,
    "3": 795,
    "4": 1004,
    "5": 1213,
    "6": 1422,
    "7": 1632,
    "8": 1841,
    "9": 2050,
    "10": 2259,
    "11": 2468,
    "12": 2677
   },
   "itemW": 195,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:pagination": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 132/132/132/132/132/132/132/132/132/132/132/132px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 132,
    "2": 132,
    "3": 132,
    "4": 132,
    "5": 132,
    "6": 132,
    "7": 132,
    "8": 132,
    "9": 132,
    "10": 132,
    "11": 132,
    "12": 132
   },
   "mobileHeights": {
    "1": 152,
    "2": 152,
    "3": 152,
    "4": 152,
    "5": 152,
    "6": 152,
    "7": 152,
    "8": 152,
    "9": 152,
    "10": 152,
    "11": 152,
    "12": 152
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:data-table": {
  "sweet": 18,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 307/359/412/464/516/568/620/673/725/777/829/881/934/986/1038/1090/1142/1194/1247/1299/1351/1403/1455/1508px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 307,
    "2": 359,
    "3": 412,
    "4": 464,
    "5": 516,
    "6": 568,
    "7": 620,
    "8": 673,
    "9": 725,
    "10": 777,
    "11": 829,
    "12": 881,
    "13": 934,
    "14": 986,
    "15": 1038,
    "16": 1090,
    "17": 1142,
    "18": 1194,
    "19": 1247,
    "20": 1299,
    "21": 1351,
    "22": 1403,
    "23": 1455,
    "24": 1508
   },
   "mobileHeights": {
    "1": 275,
    "2": 327,
    "3": 380,
    "4": 432,
    "5": 484,
    "6": 536,
    "7": 588,
    "8": 641,
    "9": 693,
    "10": 745,
    "11": 797,
    "12": 849,
    "13": 902,
    "14": 954,
    "15": 1006,
    "16": 1058,
    "17": 1110,
    "18": 1162,
    "19": 1215,
    "20": 1267,
    "21": 1319,
    "22": 1371,
    "23": 1423,
    "24": 1476
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drilldown-table",
   "web:pagination"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drilldown-table／web:pagination（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:drawer-sheet": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 132,
    "2": 132,
    "3": 132,
    "4": 132,
    "5": 132,
    "6": 132,
    "7": 132,
    "8": 132,
    "9": 132,
    "10": 132,
    "11": 132,
    "12": 132,
    "13": 132,
    "14": 132,
    "15": 132,
    "16": 132,
    "17": 132,
    "18": 132,
    "19": 132,
    "20": 132
   },
   "mobileHeights": {
    "1": 100,
    "2": 100,
    "3": 100,
    "4": 100,
    "5": 100,
    "6": 100,
    "7": 100,
    "8": 100,
    "9": 100,
    "10": 100,
    "11": 100,
    "12": 100,
    "13": 100,
    "14": 100,
    "15": 100,
    "16": 100,
    "17": 100,
    "18": 100,
    "19": 100,
    "20": 100
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:form-field-set": {
  "sweet": 8,
  "soft": 18,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 315/436/556/677/797/917/1038/1158/1278/1399/1519/1640/1760/1880/2001/2121/2241/2362/2482/2603px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 315,
    "2": 436,
    "3": 556,
    "4": 677,
    "5": 797,
    "6": 917,
    "7": 1038,
    "8": 1158,
    "9": 1278,
    "10": 1399,
    "11": 1519,
    "12": 1640,
    "13": 1760,
    "14": 1880,
    "15": 2001,
    "16": 2121,
    "17": 2241,
    "18": 2362,
    "19": 2482,
    "20": 2603
   },
   "mobileHeights": {
    "1": 283,
    "2": 404,
    "3": 524,
    "4": 645,
    "5": 765,
    "6": 885,
    "7": 1006,
    "8": 1126,
    "9": 1246,
    "10": 1367,
    "11": 1487,
    "12": 1608,
    "13": 1728,
    "14": 1848,
    "15": 1969,
    "16": 2089,
    "17": 2209,
    "18": 2330,
    "19": 2450,
    "20": 2571
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:state-block": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..1 高度 349px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 349
   },
   "mobileHeights": {
    "1": 344
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:message-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:message-list（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "web:sticky-action-bar": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187/187px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 187,
    "2": 187,
    "3": 187,
    "4": 187,
    "5": 187,
    "6": 187,
    "7": 187,
    "8": 187,
    "9": 187,
    "10": 187,
    "11": 187,
    "12": 187,
    "13": 187,
    "14": 187,
    "15": 187,
    "16": 187,
    "17": 187,
    "18": 187,
    "19": 187,
    "20": 187,
    "21": 187,
    "22": 187,
    "23": 187,
    "24": 187
   },
   "mobileHeights": {
    "1": 243,
    "2": 243,
    "3": 243,
    "4": 243,
    "5": 243,
    "6": 243,
    "7": 243,
    "8": 243,
    "9": 243,
    "10": 243,
    "11": 243,
    "12": 243,
    "13": 243,
    "14": 243,
    "15": 243,
    "16": 243,
    "17": 243,
    "18": 243,
    "19": 243,
    "20": 243,
    "21": 243,
    "22": 243,
    "23": 243,
    "24": 243
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:cart-drawer": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 132,
    "2": 132,
    "3": 132,
    "4": 132,
    "5": 132,
    "6": 132,
    "7": 132,
    "8": 132,
    "9": 132,
    "10": 132,
    "11": 132,
    "12": 132,
    "13": 132,
    "14": 132,
    "15": 132,
    "16": 132,
    "17": 132,
    "18": 132,
    "19": 132,
    "20": 132,
    "21": 132,
    "22": 132,
    "23": 132,
    "24": 132
   },
   "mobileHeights": {
    "1": 142,
    "2": 142,
    "3": 142,
    "4": 142,
    "5": 142,
    "6": 142,
    "7": 142,
    "8": 142,
    "9": 142,
    "10": 142,
    "11": 142,
    "12": 142,
    "13": 142,
    "14": 142,
    "15": 142,
    "16": 142,
    "17": 142,
    "18": 142,
    "19": 142,
    "20": 142,
    "21": 142,
    "22": 142,
    "23": 142,
    "24": 142
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drawer-sheet"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drawer-sheet（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:product-detail": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669/669px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 408px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 669,
    "2": 669,
    "3": 669,
    "4": 669,
    "5": 669,
    "6": 669,
    "7": 669,
    "8": 669,
    "9": 669,
    "10": 669,
    "11": 669,
    "12": 669,
    "13": 669,
    "14": 669,
    "15": 669,
    "16": 669,
    "17": 669,
    "18": 669,
    "19": 669,
    "20": 669,
    "21": 669,
    "22": 669,
    "23": 669,
    "24": 669
   },
   "mobileHeights": {
    "1": 966,
    "2": 966,
    "3": 966,
    "4": 966,
    "5": 966,
    "6": 966,
    "7": 966,
    "8": 966,
    "9": 966,
    "10": 966,
    "11": 966,
    "12": 966,
    "13": 966,
    "14": 966,
    "15": 966,
    "16": 966,
    "17": 966,
    "18": 966,
    "19": 966,
    "20": 966,
    "21": 966,
    "22": 966,
    "23": 966,
    "24": 966
   },
   "itemW": 408,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list",
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list／web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:variant-picker": {
  "sweet": 11,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 195/288/382/475/568/661/754/848/941/1034/1127/1220/1313/1407/1500/1593/1686/1779/1873/1966/2059/2152/2245/2339px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 195,
    "2": 288,
    "3": 382,
    "4": 475,
    "5": 568,
    "6": 661,
    "7": 754,
    "8": 848,
    "9": 941,
    "10": 1034,
    "11": 1127,
    "12": 1220,
    "13": 1313,
    "14": 1407,
    "15": 1500,
    "16": 1593,
    "17": 1686,
    "18": 1779,
    "19": 1873,
    "20": 1966,
    "21": 2059,
    "22": 2152,
    "23": 2245,
    "24": 2339
   },
   "mobileHeights": {
    "1": 163,
    "2": 308,
    "3": 402,
    "4": 547,
    "5": 640,
    "6": 785,
    "7": 878,
    "8": 1024,
    "9": 1117,
    "10": 1262,
    "11": 1355,
    "12": 1500,
    "13": 1593,
    "14": 1739,
    "15": 1832,
    "16": 1977,
    "17": 2070,
    "18": 2215,
    "19": 2309,
    "20": 2454,
    "21": 2547,
    "22": 2692,
    "23": 2785,
    "24": 2931
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:sort-bar": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132/132px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 132,
    "2": 132,
    "3": 132,
    "4": 132,
    "5": 132,
    "6": 132,
    "7": 132,
    "8": 132,
    "9": 132,
    "10": 132,
    "11": 132,
    "12": 132,
    "13": 132,
    "14": 132,
    "15": 132,
    "16": 132,
    "17": 132,
    "18": 132,
    "19": 132,
    "20": 132,
    "21": 132,
    "22": 132,
    "23": 132,
    "24": 132
   },
   "mobileHeights": {
    "1": 100,
    "2": 100,
    "3": 100,
    "4": 100,
    "5": 100,
    "6": 100,
    "7": 100,
    "8": 100,
    "9": 100,
    "10": 100,
    "11": 100,
    "12": 100,
    "13": 100,
    "14": 100,
    "15": 100,
    "16": 100,
    "17": 100,
    "18": 100,
    "19": 100,
    "20": 100,
    "21": 100,
    "22": 100,
    "23": 100,
    "24": 100
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:price-range-filter": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 317/317/317/317/317/369/369/369/369/369/421/421/421/421/421/473/473/473/473/473/525/525/525/525px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 317,
    "2": 317,
    "3": 317,
    "4": 317,
    "5": 317,
    "6": 369,
    "7": 369,
    "8": 369,
    "9": 369,
    "10": 369,
    "11": 421,
    "12": 421,
    "13": 421,
    "14": 421,
    "15": 421,
    "16": 473,
    "17": 473,
    "18": 473,
    "19": 473,
    "20": 473,
    "21": 525,
    "22": 525,
    "23": 525,
    "24": 525
   },
   "mobileHeights": {
    "1": 341,
    "2": 341,
    "3": 393,
    "4": 393,
    "5": 445,
    "6": 445,
    "7": 497,
    "8": 497,
    "9": 549,
    "10": 549,
    "11": 601,
    "12": 601,
    "13": 653,
    "14": 653,
    "15": 705,
    "16": 705,
    "17": 757,
    "18": 757,
    "19": 809,
    "20": 809,
    "21": 861,
    "22": 861,
    "23": 913,
    "24": 913
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:stock-badge": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120/120px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 120,
    "2": 120,
    "3": 120,
    "4": 120,
    "5": 120,
    "6": 120,
    "7": 120,
    "8": 120,
    "9": 120,
    "10": 120,
    "11": 120,
    "12": 120,
    "13": 120,
    "14": 120,
    "15": 120,
    "16": 120,
    "17": 120,
    "18": 120,
    "19": 120,
    "20": 120,
    "21": 120,
    "22": 120,
    "23": 120,
    "24": 120
   },
   "mobileHeights": {
    "1": 88,
    "2": 88,
    "3": 88,
    "4": 88,
    "5": 88,
    "6": 88,
    "7": 88,
    "8": 88,
    "9": 88,
    "10": 88,
    "11": 88,
    "12": 88,
    "13": 88,
    "14": 88,
    "15": 88,
    "16": 88,
    "17": 88,
    "18": 88,
    "19": 88,
    "20": 88,
    "21": 88,
    "22": 88,
    "23": 88,
    "24": 88
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:message-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:message-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:order-confirmation": {
  "sweet": 13,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 551/603/656/708/760/812/864/916/969/1021/1073/1125/1177/1230/1282/1334/1386/1438/1491/1543/1595/1647/1699/1751px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 551,
    "2": 603,
    "3": 656,
    "4": 708,
    "5": 760,
    "6": 812,
    "7": 864,
    "8": 916,
    "9": 969,
    "10": 1021,
    "11": 1073,
    "12": 1125,
    "13": 1177,
    "14": 1230,
    "15": 1282,
    "16": 1334,
    "17": 1386,
    "18": 1438,
    "19": 1491,
    "20": 1543,
    "21": 1595,
    "22": 1647,
    "23": 1699,
    "24": 1751
   },
   "mobileHeights": {
    "1": 642,
    "2": 803,
    "3": 856,
    "4": 935,
    "5": 1014,
    "6": 1066,
    "7": 1146,
    "8": 1225,
    "9": 1277,
    "10": 1357,
    "11": 1436,
    "12": 1488,
    "13": 1568,
    "14": 1647,
    "15": 1699,
    "16": 1779,
    "17": 1858,
    "18": 1910,
    "19": 1990,
    "20": 2069,
    "21": 2121,
    "22": 2201,
    "23": 2280,
    "24": 2332
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:message-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:message-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:return-policy-block": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 219/248/276/305/334/363/392/420/449/478/507/536/564/593/622/651/680/708/737/766/795/824/852/881px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 219,
    "2": 248,
    "3": 276,
    "4": 305,
    "5": 334,
    "6": 363,
    "7": 392,
    "8": 420,
    "9": 449,
    "10": 478,
    "11": 507,
    "12": 536,
    "13": 564,
    "14": 593,
    "15": 622,
    "16": 651,
    "17": 680,
    "18": 708,
    "19": 737,
    "20": 766,
    "21": 795,
    "22": 824,
    "23": 852,
    "24": 881
   },
   "mobileHeights": {
    "1": 187,
    "2": 216,
    "3": 244,
    "4": 273,
    "5": 302,
    "6": 331,
    "7": 360,
    "8": 388,
    "9": 417,
    "10": 446,
    "11": 475,
    "12": 504,
    "13": 532,
    "14": 561,
    "15": 590,
    "16": 619,
    "17": 648,
    "18": 676,
    "19": 705,
    "20": 734,
    "21": 763,
    "22": 792,
    "23": 820,
    "24": 849
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:menu-category-nav": {
  "sweet": 17,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 239/296/354/411/468/525/582/640/697/754/811/868/925/983/1040/1097/1154/1211/1269/1326/1383/1440/1497/1555px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868,
    "13": 925,
    "14": 983,
    "15": 1040,
    "16": 1097,
    "17": 1154,
    "18": 1211,
    "19": 1269,
    "20": 1326,
    "21": 1383,
    "22": 1440,
    "23": 1497,
    "24": 1555
   },
   "mobileHeights": {
    "1": 207,
    "2": 264,
    "3": 322,
    "4": 379,
    "5": 436,
    "6": 493,
    "7": 550,
    "8": 608,
    "9": 665,
    "10": 722,
    "11": 779,
    "12": 836,
    "13": 893,
    "14": 951,
    "15": 1008,
    "16": 1065,
    "17": 1122,
    "18": 1179,
    "19": 1237,
    "20": 1294,
    "21": 1351,
    "22": 1408,
    "23": 1465,
    "24": 1523
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sidebar-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sidebar-nav（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:dish-detail": {
  "sweet": 14,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 428/485/542/600/657/714/771/828/885/943/1000/1057/1114/1171/1229/1286/1343/1400/1457/1515/1572/1629/1686/1743px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 428,
    "2": 485,
    "3": 542,
    "4": 600,
    "5": 657,
    "6": 714,
    "7": 771,
    "8": 828,
    "9": 885,
    "10": 943,
    "11": 1000,
    "12": 1057,
    "13": 1114,
    "14": 1171,
    "15": 1229,
    "16": 1286,
    "17": 1343,
    "18": 1400,
    "19": 1457,
    "20": 1515,
    "21": 1572,
    "22": 1629,
    "23": 1686,
    "24": 1743
   },
   "mobileHeights": {
    "1": 519,
    "2": 576,
    "3": 633,
    "4": 690,
    "5": 747,
    "6": 804,
    "7": 862,
    "8": 919,
    "9": 976,
    "10": 1033,
    "11": 1090,
    "12": 1148,
    "13": 1205,
    "14": 1262,
    "15": 1319,
    "16": 1376,
    "17": 1434,
    "18": 1491,
    "19": 1548,
    "20": 1605,
    "21": 1662,
    "22": 1719,
    "23": 1777,
    "24": 1834
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list",
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list／web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:order-summary-bar": {
  "sweet": 14,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 445/502/559/617/674/731/788/845/903/960/1017/1074/1131/1188/1246/1303/1360/1417/1474/1532/1589/1646/1703/1760px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 445,
    "2": 502,
    "3": 559,
    "4": 617,
    "5": 674,
    "6": 731,
    "7": 788,
    "8": 845,
    "9": 903,
    "10": 960,
    "11": 1017,
    "12": 1074,
    "13": 1131,
    "14": 1188,
    "15": 1246,
    "16": 1303,
    "17": 1360,
    "18": 1417,
    "19": 1474,
    "20": 1532,
    "21": 1589,
    "22": 1646,
    "23": 1703,
    "24": 1760
   },
   "mobileHeights": {
    "1": 467,
    "2": 525,
    "3": 582,
    "4": 639,
    "5": 696,
    "6": 753,
    "7": 811,
    "8": 868,
    "9": 925,
    "10": 982,
    "11": 1039,
    "12": 1096,
    "13": 1154,
    "14": 1211,
    "15": 1268,
    "16": 1325,
    "17": 1382,
    "18": 1440,
    "19": 1497,
    "20": 1554,
    "21": 1611,
    "22": 1668,
    "23": 1726,
    "24": 1783
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:pickup-time-picker": {
  "sweet": 17,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 239/296/354/411/468/525/582/640/697/754/811/868/925/983/1040/1097/1154/1211/1269/1326/1383/1440/1497/1555px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868,
    "13": 925,
    "14": 983,
    "15": 1040,
    "16": 1097,
    "17": 1154,
    "18": 1211,
    "19": 1269,
    "20": 1326,
    "21": 1383,
    "22": 1440,
    "23": 1497,
    "24": 1555
   },
   "mobileHeights": {
    "1": 207,
    "2": 264,
    "3": 322,
    "4": 379,
    "5": 436,
    "6": 493,
    "7": 550,
    "8": 608,
    "9": 665,
    "10": 722,
    "11": 779,
    "12": 836,
    "13": 893,
    "14": 951,
    "15": 1008,
    "16": 1065,
    "17": 1122,
    "18": 1179,
    "19": 1237,
    "20": 1294,
    "21": 1351,
    "22": 1408,
    "23": 1465,
    "24": 1523
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:dietary-filter": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382/1439/1496/1554/1611px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382,
    "21": 1439,
    "22": 1496,
    "23": 1554,
    "24": 1611
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411,
    "21": 1468,
    "22": 1526,
    "23": 1583,
    "24": 1640
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:queue-status": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 533/591/648/705/762/819/877/934/991/1048/1105/1162/1220/1277/1334/1391/1448/1506/1563/1620/1677/1734/1792/1849px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 533,
    "2": 591,
    "3": 648,
    "4": 705,
    "5": 762,
    "6": 819,
    "7": 877,
    "8": 934,
    "9": 991,
    "10": 1048,
    "11": 1105,
    "12": 1162,
    "13": 1220,
    "14": 1277,
    "15": 1334,
    "16": 1391,
    "17": 1448,
    "18": 1506,
    "19": 1563,
    "20": 1620,
    "21": 1677,
    "22": 1734,
    "23": 1792,
    "24": 1849
   },
   "mobileHeights": {
    "1": 556,
    "2": 613,
    "3": 670,
    "4": 727,
    "5": 785,
    "6": 842,
    "7": 899,
    "8": 956,
    "9": 1013,
    "10": 1070,
    "11": 1128,
    "12": 1185,
    "13": 1242,
    "14": 1299,
    "15": 1356,
    "16": 1414,
    "17": 1471,
    "18": 1528,
    "19": 1585,
    "20": 1642,
    "21": 1700,
    "22": 1757,
    "23": 1814,
    "24": 1871
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:groupbuy-deadline": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504/504px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 504,
    "2": 504,
    "3": 504,
    "4": 504,
    "5": 504,
    "6": 504,
    "7": 504,
    "8": 504,
    "9": 504,
    "10": 504,
    "11": 504,
    "12": 504,
    "13": 504,
    "14": 504,
    "15": 504,
    "16": 504,
    "17": 504,
    "18": 504,
    "19": 504,
    "20": 504,
    "21": 504,
    "22": 504,
    "23": 504,
    "24": 504
   },
   "mobileHeights": {
    "1": 527,
    "2": 527,
    "3": 527,
    "4": 527,
    "5": 527,
    "6": 527,
    "7": 527,
    "8": 527,
    "9": 527,
    "10": 527,
    "11": 527,
    "12": 527,
    "13": 527,
    "14": 527,
    "15": 527,
    "16": 527,
    "17": 527,
    "18": 527,
    "19": 527,
    "20": 527,
    "21": 527,
    "22": 527,
    "23": 527,
    "24": 527
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:task-queue": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:bulk-action-bar": {
  "sweet": 14,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 401/458/515/572/630/687/744/801/858/916/973/1030/1087/1144/1201/1259/1316/1373/1430/1487px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 401,
    "2": 458,
    "3": 515,
    "4": 572,
    "5": 630,
    "6": 687,
    "7": 744,
    "8": 801,
    "9": 858,
    "10": 916,
    "11": 973,
    "12": 1030,
    "13": 1087,
    "14": 1144,
    "15": 1201,
    "16": 1259,
    "17": 1316,
    "18": 1373,
    "19": 1430,
    "20": 1487
   },
   "mobileHeights": {
    "1": 423,
    "2": 480,
    "3": 538,
    "4": 595,
    "5": 652,
    "6": 709,
    "7": 766,
    "8": 824,
    "9": 881,
    "10": 938,
    "11": 995,
    "12": 1052,
    "13": 1109,
    "14": 1167,
    "15": 1224,
    "16": 1281,
    "17": 1338,
    "18": 1395,
    "19": 1453,
    "20": 1510
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:audit-log": {
  "sweet": 17,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 239/296/354/411/468/525/582/640/697/754/811/868/925/983/1040/1097/1154/1211/1269/1326px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868,
    "13": 925,
    "14": 983,
    "15": 1040,
    "16": 1097,
    "17": 1154,
    "18": 1211,
    "19": 1269,
    "20": 1326
   },
   "mobileHeights": {
    "1": 234,
    "2": 319,
    "3": 403,
    "4": 488,
    "5": 572,
    "6": 656,
    "7": 741,
    "8": 825,
    "9": 909,
    "10": 994,
    "11": 1078,
    "12": 1163,
    "13": 1247,
    "14": 1331,
    "15": 1416,
    "16": 1500,
    "17": 1584,
    "18": 1669,
    "19": 1753,
    "20": 1838
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:role-permissions": {
  "sweet": 12,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 515/572/630/687/744/801/858/915/973/1030/1087/1144/1201/1259/1316/1373/1430/1487/1545/1602px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 515,
    "2": 572,
    "3": 630,
    "4": 687,
    "5": 744,
    "6": 801,
    "7": 858,
    "8": 915,
    "9": 973,
    "10": 1030,
    "11": 1087,
    "12": 1144,
    "13": 1201,
    "14": 1259,
    "15": 1316,
    "16": 1373,
    "17": 1430,
    "18": 1487,
    "19": 1545,
    "20": 1602
   },
   "mobileHeights": {
    "1": 544,
    "2": 602,
    "3": 659,
    "4": 716,
    "5": 773,
    "6": 830,
    "7": 888,
    "8": 945,
    "9": 1002,
    "10": 1059,
    "11": 1116,
    "12": 1173,
    "13": 1231,
    "14": 1288,
    "15": 1345,
    "16": 1402,
    "17": 1459,
    "18": 1517,
    "19": 1574,
    "20": 1631
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:comparison-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:comparison-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:approval-queue": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:import-export": {
  "sweet": 14,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 401/458/515/572/630/687/744/801/858/916/973/1030/1087/1144/1201/1259/1316/1373/1430/1487px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 401,
    "2": 458,
    "3": 515,
    "4": 572,
    "5": 630,
    "6": 687,
    "7": 744,
    "8": 801,
    "9": 858,
    "10": 916,
    "11": 973,
    "12": 1030,
    "13": 1087,
    "14": 1144,
    "15": 1201,
    "16": 1259,
    "17": 1316,
    "18": 1373,
    "19": 1430,
    "20": 1487
   },
   "mobileHeights": {
    "1": 423,
    "2": 480,
    "3": 538,
    "4": 595,
    "5": 652,
    "6": 709,
    "7": 766,
    "8": 824,
    "9": 881,
    "10": 938,
    "11": 995,
    "12": 1052,
    "13": 1109,
    "14": 1167,
    "15": 1224,
    "16": 1281,
    "17": 1338,
    "18": 1395,
    "19": 1453,
    "20": 1510
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:detail-drawer-admin": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 340/397/454/511/568/626/683/740/797/854/911/969/1026/1083/1140/1197/1255/1312/1369/1426px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 340,
    "2": 397,
    "3": 454,
    "4": 511,
    "5": 568,
    "6": 626,
    "7": 683,
    "8": 740,
    "9": 797,
    "10": 854,
    "11": 911,
    "12": 969,
    "13": 1026,
    "14": 1083,
    "15": 1140,
    "16": 1197,
    "17": 1255,
    "18": 1312,
    "19": 1369,
    "20": 1426
   },
   "mobileHeights": {
    "1": 430,
    "2": 487,
    "3": 545,
    "4": 602,
    "5": 659,
    "6": 716,
    "7": 773,
    "8": 830,
    "9": 888,
    "10": 945,
    "11": 1002,
    "12": 1059,
    "13": 1116,
    "14": 1174,
    "15": 1231,
    "16": 1288,
    "17": 1345,
    "18": 1402,
    "19": 1460,
    "20": 1517
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:cart-drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:cart-drawer（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:trust-badges": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 295/353/410/467/524/581/639/696/753/810/867/924px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:logo-wall"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:logo-wall（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:case-metrics-band": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 295/353/410/467/524/581/639/696/753/810/867/924px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:return-policy-block"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:return-policy-block（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:sticky-cta-bar": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 372/372/372/372/372/372/372/372/372/372/372/372px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 372,
    "2": 372,
    "3": 372,
    "4": 372,
    "5": 372,
    "6": 372,
    "7": 372,
    "8": 372,
    "9": 372,
    "10": 372,
    "11": 372,
    "12": 372
   },
   "mobileHeights": {
    "1": 394,
    "2": 394,
    "3": 394,
    "4": 394,
    "5": 394,
    "6": 394,
    "7": 394,
    "8": 394,
    "9": 394,
    "10": 394,
    "11": 394,
    "12": 394
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:gallery-lightbox": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 340/397/454/511/568/626/683/740/797/854/911/969px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 340,
    "2": 397,
    "3": 454,
    "4": 511,
    "5": 568,
    "6": 626,
    "7": 683,
    "8": 740,
    "9": 797,
    "10": 854,
    "11": 911,
    "12": 969
   },
   "mobileHeights": {
    "1": 369,
    "2": 426,
    "3": 483,
    "4": 540,
    "5": 598,
    "6": 655,
    "7": 712,
    "8": 769,
    "9": 826,
    "10": 884,
    "11": 941,
    "12": 998
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drawer-sheet"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drawer-sheet（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:process-timeline": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 357/414/471/528/585/643/700/757/814/871/929/986px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 357,
    "2": 414,
    "3": 471,
    "4": 528,
    "5": 585,
    "6": 643,
    "7": 700,
    "8": 757,
    "9": 814,
    "10": 871,
    "11": 929,
    "12": 986
   },
   "mobileHeights": {
    "1": 379,
    "2": 436,
    "3": 493,
    "4": 551,
    "5": 608,
    "6": 665,
    "7": 722,
    "8": 779,
    "9": 837,
    "10": 894,
    "11": 951,
    "12": 1008
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:price-compare-mini": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 239/296/354/411/468/525/582/640/697/754/811/868px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868
   },
   "mobileHeights": {
    "1": 234,
    "2": 319,
    "3": 403,
    "4": 488,
    "5": 572,
    "6": 656,
    "7": 741,
    "8": 825,
    "9": 909,
    "10": 994,
    "11": 1078,
    "12": 1163
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:role-permissions"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:role-permissions（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:time-slot-picker": {
  "sweet": 15,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 357/414/471/528/585/643/700/757/814/871/929/986/1043/1100/1157/1214/1272/1329/1386/1443px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 357,
    "2": 414,
    "3": 471,
    "4": 528,
    "5": 585,
    "6": 643,
    "7": 700,
    "8": 757,
    "9": 814,
    "10": 871,
    "11": 929,
    "12": 986,
    "13": 1043,
    "14": 1100,
    "15": 1157,
    "16": 1214,
    "17": 1272,
    "18": 1329,
    "19": 1386,
    "20": 1443
   },
   "mobileHeights": {
    "1": 379,
    "2": 436,
    "3": 493,
    "4": 551,
    "5": 608,
    "6": 665,
    "7": 722,
    "8": 779,
    "9": 837,
    "10": 894,
    "11": 951,
    "12": 1008,
    "13": 1065,
    "14": 1122,
    "15": 1180,
    "16": 1237,
    "17": 1294,
    "18": 1351,
    "19": 1408,
    "20": 1466
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:staff-picker": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:service-menu": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 466,
    "4": 523,
    "5": 581,
    "6": 665,
    "7": 722,
    "8": 779,
    "9": 864,
    "10": 921,
    "11": 978,
    "12": 1062,
    "13": 1120,
    "14": 1177,
    "15": 1261,
    "16": 1318,
    "17": 1376,
    "18": 1460,
    "19": 1517,
    "20": 1574
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:booking-summary": {
  "sweet": 13,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 472/529/587/644/701/758/815/872/930/987/1044/1101/1158/1216/1273/1330/1387/1444/1502/1559px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 472,
    "2": 529,
    "3": 587,
    "4": 644,
    "5": 701,
    "6": 758,
    "7": 815,
    "8": 872,
    "9": 930,
    "10": 987,
    "11": 1044,
    "12": 1101,
    "13": 1158,
    "14": 1216,
    "15": 1273,
    "16": 1330,
    "17": 1387,
    "18": 1444,
    "19": 1502,
    "20": 1559
   },
   "mobileHeights": {
    "1": 536,
    "2": 593,
    "3": 650,
    "4": 707,
    "5": 764,
    "6": 821,
    "7": 879,
    "8": 936,
    "9": 993,
    "10": 1050,
    "11": 1107,
    "12": 1165,
    "13": 1222,
    "14": 1279,
    "15": 1336,
    "16": 1393,
    "17": 1451,
    "18": 1508,
    "19": 1565,
    "20": 1622
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:last5-verify"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:last5-verify（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:reminder-settings": {
  "sweet": 14,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 445/502/559/617/674/731/788/845/903/960/1017/1074/1131/1188/1246/1303/1360/1417/1474/1532px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 445,
    "2": 502,
    "3": 559,
    "4": 617,
    "5": 674,
    "6": 731,
    "7": 788,
    "8": 845,
    "9": 903,
    "10": 960,
    "11": 1017,
    "12": 1074,
    "13": 1131,
    "14": 1188,
    "15": 1246,
    "16": 1303,
    "17": 1360,
    "18": 1417,
    "19": 1474,
    "20": 1532
   },
   "mobileHeights": {
    "1": 467,
    "2": 525,
    "3": 582,
    "4": 639,
    "5": 696,
    "6": 753,
    "7": 811,
    "8": 868,
    "9": 925,
    "10": 982,
    "11": 1039,
    "12": 1096,
    "13": 1154,
    "14": 1211,
    "15": 1268,
    "16": 1325,
    "17": 1382,
    "18": 1440,
    "19": 1497,
    "20": 1554
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:waitlist-block": {
  "sweet": 14,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 445/502/559/617/674/731/788/845/903/960/1017/1074/1131/1188/1246/1303/1360/1417/1474/1532px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 445,
    "2": 502,
    "3": 559,
    "4": 617,
    "5": 674,
    "6": 731,
    "7": 788,
    "8": 845,
    "9": 903,
    "10": 960,
    "11": 1017,
    "12": 1074,
    "13": 1131,
    "14": 1188,
    "15": 1246,
    "16": 1303,
    "17": 1360,
    "18": 1417,
    "19": 1474,
    "20": 1532
   },
   "mobileHeights": {
    "1": 467,
    "2": 525,
    "3": 582,
    "4": 639,
    "5": 696,
    "6": 753,
    "7": 811,
    "8": 868,
    "9": 925,
    "10": 982,
    "11": 1039,
    "12": 1096,
    "13": 1154,
    "14": 1211,
    "15": 1268,
    "16": 1325,
    "17": 1382,
    "18": 1440,
    "19": 1497,
    "20": 1554
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:ticket-tier-picker": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 357/414/471/528/585/643/700/757/814/871/929/986/1043/1100/1157/1214/1272/1329/1386/1443/1500/1558/1615/1672px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 357,
    "2": 414,
    "3": 471,
    "4": 528,
    "5": 585,
    "6": 643,
    "7": 700,
    "8": 757,
    "9": 814,
    "10": 871,
    "11": 929,
    "12": 986,
    "13": 1043,
    "14": 1100,
    "15": 1157,
    "16": 1214,
    "17": 1272,
    "18": 1329,
    "19": 1386,
    "20": 1443,
    "21": 1500,
    "22": 1558,
    "23": 1615,
    "24": 1672
   },
   "mobileHeights": {
    "1": 379,
    "2": 436,
    "3": 493,
    "4": 551,
    "5": 608,
    "6": 665,
    "7": 722,
    "8": 779,
    "9": 837,
    "10": 894,
    "11": 951,
    "12": 1008,
    "13": 1065,
    "14": 1122,
    "15": 1180,
    "16": 1237,
    "17": 1294,
    "18": 1351,
    "19": 1408,
    "20": 1466,
    "21": 1523,
    "22": 1580,
    "23": 1637,
    "24": 1694
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:member-tiers"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:member-tiers（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:fee-disclosure": {
  "sweet": 14,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 401/458/515/572/630/687/744/801/858/916/973/1030/1087/1144/1201/1259/1316/1373/1430/1487/1545/1602/1659/1716px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 401,
    "2": 458,
    "3": 515,
    "4": 572,
    "5": 630,
    "6": 687,
    "7": 744,
    "8": 801,
    "9": 858,
    "10": 916,
    "11": 973,
    "12": 1030,
    "13": 1087,
    "14": 1144,
    "15": 1201,
    "16": 1259,
    "17": 1316,
    "18": 1373,
    "19": 1430,
    "20": 1487,
    "21": 1545,
    "22": 1602,
    "23": 1659,
    "24": 1716
   },
   "mobileHeights": {
    "1": 423,
    "2": 480,
    "3": 538,
    "4": 595,
    "5": 652,
    "6": 709,
    "7": 766,
    "8": 824,
    "9": 881,
    "10": 938,
    "11": 995,
    "12": 1052,
    "13": 1109,
    "14": 1167,
    "15": 1224,
    "16": 1281,
    "17": 1338,
    "18": 1395,
    "19": 1453,
    "20": 1510,
    "21": 1567,
    "22": 1624,
    "23": 1681,
    "24": 1739
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:checkin-qr": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 384/441/498/555/613/670/727/784/841/898/956/1013/1070/1127/1184/1242/1299/1356/1413/1470/1528/1585/1642/1699px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 384,
    "2": 441,
    "3": 498,
    "4": 555,
    "5": 613,
    "6": 670,
    "7": 727,
    "8": 784,
    "9": 841,
    "10": 898,
    "11": 956,
    "12": 1013,
    "13": 1070,
    "14": 1127,
    "15": 1184,
    "16": 1242,
    "17": 1299,
    "18": 1356,
    "19": 1413,
    "20": 1470,
    "21": 1528,
    "22": 1585,
    "23": 1642,
    "24": 1699
   },
   "mobileHeights": {
    "1": 413,
    "2": 470,
    "3": 527,
    "4": 585,
    "5": 642,
    "6": 699,
    "7": 756,
    "8": 813,
    "9": 871,
    "10": 928,
    "11": 985,
    "12": 1042,
    "13": 1099,
    "14": 1156,
    "15": 1214,
    "16": 1271,
    "17": 1328,
    "18": 1385,
    "19": 1442,
    "20": 1500,
    "21": 1557,
    "22": 1614,
    "23": 1671,
    "24": 1728
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:speaker-grid": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382/1439/1496/1554/1611px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382,
    "21": 1439,
    "22": 1496,
    "23": 1554,
    "24": 1611
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411,
    "21": 1468,
    "22": 1526,
    "23": 1583,
    "24": 1640
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:sponsor-wall": {
  "sweet": 17,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 239/296/354/411/468/525/582/640/697/754/811/868/925/983/1040/1097/1154/1211/1269/1326/1383/1440/1497/1555px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868,
    "13": 925,
    "14": 983,
    "15": 1040,
    "16": 1097,
    "17": 1154,
    "18": 1211,
    "19": 1269,
    "20": 1326,
    "21": 1383,
    "22": 1440,
    "23": 1497,
    "24": 1555
   },
   "mobileHeights": {
    "1": 262,
    "2": 346,
    "3": 458,
    "4": 569,
    "5": 653,
    "6": 765,
    "7": 877,
    "8": 961,
    "9": 1073,
    "10": 1184,
    "11": 1268,
    "12": 1380,
    "13": 1492,
    "14": 1576,
    "15": 1688,
    "16": 1799,
    "17": 1883,
    "18": 1995,
    "19": 2107,
    "20": 2191,
    "21": 2303,
    "22": 2414,
    "23": 2498,
    "24": 2610
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:works-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:works-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:refund-policy-block": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382/1439/1496/1554/1611px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382,
    "21": 1439,
    "22": 1496,
    "23": 1554,
    "24": 1611
   },
   "mobileHeights": {
    "1": 352,
    "2": 409,
    "3": 466,
    "4": 551,
    "5": 608,
    "6": 665,
    "7": 749,
    "8": 807,
    "9": 864,
    "10": 948,
    "11": 1005,
    "12": 1062,
    "13": 1147,
    "14": 1204,
    "15": 1261,
    "16": 1346,
    "17": 1403,
    "18": 1460,
    "19": 1544,
    "20": 1602,
    "21": 1659,
    "22": 1743,
    "23": 1800,
    "24": 1857
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:reading-progress": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 372/372/372/372/372/372/372/372/372/372/372/372px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 372,
    "2": 372,
    "3": 372,
    "4": 372,
    "5": 372,
    "6": 372,
    "7": 372,
    "8": 372,
    "9": 372,
    "10": 372,
    "11": 372,
    "12": 372
   },
   "mobileHeights": {
    "1": 394,
    "2": 394,
    "3": 394,
    "4": 394,
    "5": 394,
    "6": 394,
    "7": 394,
    "8": 394,
    "9": 394,
    "10": 394,
    "11": 394,
    "12": 394
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:paywall-block": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 340/397/454/511/568/626/683/740/797/854/911/969px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 340,
    "2": 397,
    "3": 454,
    "4": 511,
    "5": 568,
    "6": 626,
    "7": 683,
    "8": 740,
    "9": 797,
    "10": 854,
    "11": 911,
    "12": 969
   },
   "mobileHeights": {
    "1": 403,
    "2": 460,
    "3": 517,
    "4": 575,
    "5": 632,
    "6": 689,
    "7": 746,
    "8": 803,
    "9": 860,
    "10": 918,
    "11": 975,
    "12": 1032
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:order-summary-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:order-summary-bar（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:bookmark-list": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 295/353/410/467/524/581/639/696/753/810/867/924px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:series-nav": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 389/446/503/560/618/675/732/789/846/903/961/1018px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 389,
    "2": 446,
    "3": 503,
    "4": 560,
    "5": 618,
    "6": 675,
    "7": 732,
    "8": 789,
    "9": 846,
    "10": 903,
    "11": 961,
    "12": 1018
   },
   "mobileHeights": {
    "1": 357,
    "2": 414,
    "3": 471,
    "4": 528,
    "5": 586,
    "6": 643,
    "7": 700,
    "8": 757,
    "9": 814,
    "10": 871,
    "11": 929,
    "12": 986
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:menu-category-nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:menu-category-nav（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:comment-thread": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 295/353/410/467/524/581/639/696/753/810/867/924px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924
   },
   "mobileHeights": {
    "1": 352,
    "2": 409,
    "3": 493,
    "4": 551,
    "5": 608,
    "6": 692,
    "7": 749,
    "8": 807,
    "9": 891,
    "10": 948,
    "11": 1005,
    "12": 1090
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:service-menu"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:service-menu（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:highlight-share": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 340/397/454/511/568/626/683/740/797/854/911/969px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 340,
    "2": 397,
    "3": 454,
    "4": 511,
    "5": 568,
    "6": 626,
    "7": 683,
    "8": 740,
    "9": 797,
    "10": 854,
    "11": 911,
    "12": 969
   },
   "mobileHeights": {
    "1": 430,
    "2": 487,
    "3": 545,
    "4": 602,
    "5": 659,
    "6": 716,
    "7": 773,
    "8": 830,
    "9": 888,
    "10": 945,
    "11": 1002,
    "12": 1059
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drawer-sheet"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drawer-sheet（目標 hard 20＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:date-range-picker": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 384/441/498/555/613/670/727/784/841/898/956/1013/1070/1127/1184/1242/1299/1356/1413/1470/1528/1585/1642/1699px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 384,
    "2": 441,
    "3": 498,
    "4": 555,
    "5": 613,
    "6": 670,
    "7": 727,
    "8": 784,
    "9": 841,
    "10": 898,
    "11": 956,
    "12": 1013,
    "13": 1070,
    "14": 1127,
    "15": 1184,
    "16": 1242,
    "17": 1299,
    "18": 1356,
    "19": 1413,
    "20": 1470,
    "21": 1528,
    "22": 1585,
    "23": 1642,
    "24": 1699
   },
   "mobileHeights": {
    "1": 413,
    "2": 470,
    "3": 527,
    "4": 585,
    "5": 642,
    "6": 699,
    "7": 756,
    "8": 813,
    "9": 871,
    "10": 928,
    "11": 985,
    "12": 1042,
    "13": 1099,
    "14": 1156,
    "15": 1214,
    "16": 1271,
    "17": 1328,
    "18": 1385,
    "19": 1442,
    "20": 1500,
    "21": 1557,
    "22": 1614,
    "23": 1671,
    "24": 1728
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:kpi-delta-card": {
  "sweet": 17,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 239/296/354/411/468/525/582/640/697/754/811/868/925/983/1040/1097/1154/1211/1269/1326/1383/1440/1497/1555px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 239,
    "2": 296,
    "3": 354,
    "4": 411,
    "5": 468,
    "6": 525,
    "7": 582,
    "8": 640,
    "9": 697,
    "10": 754,
    "11": 811,
    "12": 868,
    "13": 925,
    "14": 983,
    "15": 1040,
    "16": 1097,
    "17": 1154,
    "18": 1211,
    "19": 1269,
    "20": 1326,
    "21": 1383,
    "22": 1440,
    "23": 1497,
    "24": 1555
   },
   "mobileHeights": {
    "1": 234,
    "2": 292,
    "3": 349,
    "4": 433,
    "5": 490,
    "6": 548,
    "7": 632,
    "8": 689,
    "9": 746,
    "10": 831,
    "11": 888,
    "12": 945,
    "13": 1029,
    "14": 1087,
    "15": 1144,
    "16": 1228,
    "17": 1285,
    "18": 1343,
    "19": 1427,
    "20": 1484,
    "21": 1541,
    "22": 1626,
    "23": 1683,
    "24": 1740
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:chart-legend-toggle": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 295/353/410/467/524/581/639/696/753/810/867/924/982/1039/1096/1153/1210/1268/1325/1382/1439/1496/1554/1611px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 295,
    "2": 353,
    "3": 410,
    "4": 467,
    "5": 524,
    "6": 581,
    "7": 639,
    "8": 696,
    "9": 753,
    "10": 810,
    "11": 867,
    "12": 924,
    "13": 982,
    "14": 1039,
    "15": 1096,
    "16": 1153,
    "17": 1210,
    "18": 1268,
    "19": 1325,
    "20": 1382,
    "21": 1439,
    "22": 1496,
    "23": 1554,
    "24": 1611
   },
   "mobileHeights": {
    "1": 325,
    "2": 382,
    "3": 439,
    "4": 496,
    "5": 553,
    "6": 611,
    "7": 668,
    "8": 725,
    "9": 782,
    "10": 839,
    "11": 897,
    "12": 954,
    "13": 1011,
    "14": 1068,
    "15": 1125,
    "16": 1182,
    "17": 1240,
    "18": 1297,
    "19": 1354,
    "20": 1411,
    "21": 1468,
    "22": 1526,
    "23": 1583,
    "24": 1640
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:methodology-note": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311/311px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 311,
    "2": 311,
    "3": 311,
    "4": 311,
    "5": 311,
    "6": 311,
    "7": 311,
    "8": 311,
    "9": 311,
    "10": 311,
    "11": 311,
    "12": 311,
    "13": 311,
    "14": 311,
    "15": 311,
    "16": 311,
    "17": 311,
    "18": 311,
    "19": 311,
    "20": 311,
    "21": 311,
    "22": 311,
    "23": 311,
    "24": 311
   },
   "mobileHeights": {
    "1": 462,
    "2": 462,
    "3": 462,
    "4": 462,
    "5": 462,
    "6": 462,
    "7": 462,
    "8": 462,
    "9": 462,
    "10": 462,
    "11": 462,
    "12": 462,
    "13": 462,
    "14": 462,
    "15": 462,
    "16": 462,
    "17": 462,
    "18": 462,
    "19": 462,
    "20": 462,
    "21": 462,
    "22": 462,
    "23": 462,
    "24": 462
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-body"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-body（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:drilldown-table": {
  "sweet": 11,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 311/395/479/564/648/732/817/901/986/1070/1154/1239/1323/1407/1492/1576/1661/1745/1829/1914/1998/2082/2167/2251px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 311,
    "2": 395,
    "3": 479,
    "4": 564,
    "5": 648,
    "6": 732,
    "7": 817,
    "8": 901,
    "9": 986,
    "10": 1070,
    "11": 1154,
    "12": 1239,
    "13": 1323,
    "14": 1407,
    "15": 1492,
    "16": 1576,
    "17": 1661,
    "18": 1745,
    "19": 1829,
    "20": 1914,
    "21": 1998,
    "22": 2082,
    "23": 2167,
    "24": 2251
   },
   "mobileHeights": {
    "1": 306,
    "2": 417,
    "3": 529,
    "4": 640,
    "5": 752,
    "6": 864,
    "7": 975,
    "8": 1087,
    "9": 1198,
    "10": 1310,
    "11": 1421,
    "12": 1533,
    "13": 1645,
    "14": 1756,
    "15": 1868,
    "16": 1979,
    "17": 2091,
    "18": 2202,
    "19": 2314,
    "20": 2425,
    "21": 2537,
    "22": 2649,
    "23": 2760,
    "24": 2872
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:pagination"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:pagination（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:export-menu": {
  "sweet": 15,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 357/414/471/528/585/643/700/757/814/871/929/986/1043/1100/1157/1214/1272/1329/1386/1443/1500/1558/1615/1672px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 357,
    "2": 414,
    "3": 471,
    "4": 528,
    "5": 585,
    "6": 643,
    "7": 700,
    "8": 757,
    "9": 814,
    "10": 871,
    "11": 929,
    "12": 986,
    "13": 1043,
    "14": 1100,
    "15": 1157,
    "16": 1214,
    "17": 1272,
    "18": 1329,
    "19": 1386,
    "20": 1443,
    "21": 1500,
    "22": 1558,
    "23": 1615,
    "24": 1672
   },
   "mobileHeights": {
    "1": 379,
    "2": 436,
    "3": 493,
    "4": 551,
    "5": 608,
    "6": 665,
    "7": 722,
    "8": 779,
    "9": 837,
    "10": 894,
    "11": 951,
    "12": 1008,
    "13": 1065,
    "14": 1122,
    "15": 1180,
    "16": 1237,
    "17": 1294,
    "18": 1351,
    "19": 1408,
    "20": 1466,
    "21": 1523,
    "22": 1580,
    "23": 1637,
    "24": 1694
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:sticky-action-bar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:sticky-action-bar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:last5-verify": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227/227px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 227,
    "2": 227,
    "3": 227,
    "4": 227,
    "5": 227,
    "6": 227,
    "7": 227,
    "8": 227,
    "9": 227,
    "10": 227,
    "11": 227,
    "12": 227,
    "13": 227,
    "14": 227,
    "15": 227,
    "16": 227,
    "17": 227,
    "18": 227,
    "19": 227,
    "20": 227,
    "21": 227,
    "22": 227,
    "23": 227,
    "24": 227
   },
   "mobileHeights": {
    "1": 251,
    "2": 251,
    "3": 251,
    "4": 251,
    "5": 251,
    "6": 251,
    "7": 251,
    "8": 251,
    "9": 251,
    "10": 251,
    "11": 251,
    "12": 251,
    "13": 251,
    "14": 251,
    "15": 251,
    "16": 251,
    "17": 251,
    "18": 251,
    "19": 251,
    "20": 251,
    "21": 251,
    "22": 251,
    "23": 251,
    "24": 251
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:order-lookup": {
  "sweet": 10,
  "soft": 23,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 319/412/506/599/692/785/878/972/1065/1158/1251/1344/1438/1531/1624/1717/1810/1903/1997/2090/2183/2276/2369/2463px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 319,
    "2": 412,
    "3": 506,
    "4": 599,
    "5": 692,
    "6": 785,
    "7": 878,
    "8": 972,
    "9": 1065,
    "10": 1158,
    "11": 1251,
    "12": 1344,
    "13": 1438,
    "14": 1531,
    "15": 1624,
    "16": 1717,
    "17": 1810,
    "18": 1903,
    "19": 1997,
    "20": 2090,
    "21": 2183,
    "22": 2276,
    "23": 2369,
    "24": 2463
   },
   "mobileHeights": {
    "1": 287,
    "2": 380,
    "3": 474,
    "4": 567,
    "5": 660,
    "6": 753,
    "7": 846,
    "8": 940,
    "9": 1033,
    "10": 1126,
    "11": 1219,
    "12": 1312,
    "13": 1406,
    "14": 1499,
    "15": 1592,
    "16": 1685,
    "17": 1778,
    "18": 1871,
    "19": 1965,
    "20": 2058,
    "21": 2151,
    "22": 2244,
    "23": 2337,
    "24": 2431
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:filter-sidebar"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:filter-sidebar（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:limit-meter": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260/260px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 260,
    "2": 260,
    "3": 260,
    "4": 260,
    "5": 260,
    "6": 260,
    "7": 260,
    "8": 260,
    "9": 260,
    "10": 260,
    "11": 260,
    "12": 260,
    "13": 260,
    "14": 260,
    "15": 260,
    "16": 260,
    "17": 260,
    "18": 260,
    "19": 260,
    "20": 260,
    "21": 260,
    "22": 260,
    "23": 260,
    "24": 260
   },
   "mobileHeights": {
    "1": 228,
    "2": 228,
    "3": 228,
    "4": 228,
    "5": 228,
    "6": 228,
    "7": 228,
    "8": 228,
    "9": 228,
    "10": 228,
    "11": 228,
    "12": 228,
    "13": 228,
    "14": 228,
    "15": 228,
    "16": 228,
    "17": 228,
    "18": 228,
    "19": 228,
    "20": 228,
    "21": 228,
    "22": 228,
    "23": 228,
    "24": 228
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:kpi-delta-card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:kpi-delta-card（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:caption-editor": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 278/278/278/278/278/278/278/278/278/278/278/278/278/278/278/278/278/278/278/278px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 278,
    "2": 278,
    "3": 278,
    "4": 278,
    "5": 278,
    "6": 278,
    "7": 278,
    "8": 278,
    "9": 278,
    "10": 278,
    "11": 278,
    "12": 278,
    "13": 278,
    "14": 278,
    "15": 278,
    "16": 278,
    "17": 278,
    "18": 278,
    "19": 278,
    "20": 278
   },
   "mobileHeights": {
    "1": 246,
    "2": 246,
    "3": 246,
    "4": 246,
    "5": 246,
    "6": 246,
    "7": 246,
    "8": 246,
    "9": 246,
    "10": 246,
    "11": 246,
    "12": 246,
    "13": 246,
    "14": 246,
    "15": 246,
    "16": 246,
    "17": 246,
    "18": 246,
    "19": 246,
    "20": 246
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:sticker-picker": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 191/191/191/191/191/191/191/191/191/191/247/247/247/247/247/247/247/247/247/247px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 191,
    "5": 191,
    "6": 191,
    "7": 191,
    "8": 191,
    "9": 191,
    "10": 191,
    "11": 247,
    "12": 247,
    "13": 247,
    "14": 247,
    "15": 247,
    "16": 247,
    "17": 247,
    "18": 247,
    "19": 247,
    "20": 247
   },
   "mobileHeights": {
    "1": 159,
    "2": 215,
    "3": 271,
    "4": 327,
    "5": 383,
    "6": 439,
    "7": 495,
    "8": 551,
    "9": 607,
    "10": 663,
    "11": 719,
    "12": 775,
    "13": 831,
    "14": 887,
    "15": 943,
    "16": 999,
    "17": 1055,
    "18": 1111,
    "19": 1167,
    "20": 1223
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:style-presets": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 191/191/191/191/191/191/191/191/191/247/247/247/247/247/247/247/247/247/303/303px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 191,
    "5": 191,
    "6": 191,
    "7": 191,
    "8": 191,
    "9": 191,
    "10": 247,
    "11": 247,
    "12": 247,
    "13": 247,
    "14": 247,
    "15": 247,
    "16": 247,
    "17": 247,
    "18": 247,
    "19": 303,
    "20": 303
   },
   "mobileHeights": {
    "1": 159,
    "2": 215,
    "3": 271,
    "4": 327,
    "5": 383,
    "6": 439,
    "7": 495,
    "8": 551,
    "9": 607,
    "10": 663,
    "11": 719,
    "12": 775,
    "13": 831,
    "14": 887,
    "15": 943,
    "16": 999,
    "17": 1055,
    "18": 1111,
    "19": 1167,
    "20": 1223
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:seat-picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:seat-picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:scene-timeline": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 233/284/335/386/438/489/540/591/642/693/744/795px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 233,
    "2": 284,
    "3": 335,
    "4": 386,
    "5": 438,
    "6": 489,
    "7": 540,
    "8": 591,
    "9": 642,
    "10": 693,
    "11": 744,
    "12": 795
   },
   "mobileHeights": {
    "1": 201,
    "2": 252,
    "3": 303,
    "4": 354,
    "5": 406,
    "6": 457,
    "7": 508,
    "8": 559,
    "9": 610,
    "10": 661,
    "11": 712,
    "12": 763
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:checkout-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:checkout-steps（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:award-reveal": {
  "sweet": 12,
  "soft": 12,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..12 高度 190/190/190/190/190/190/190/190/190/190/190/190px；sweet≤1200px／soft≤2400px 門檻定義 E4；件數不影響高度（單塊））",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 190,
    "2": 190,
    "3": 190,
    "4": 190,
    "5": 190,
    "6": 190,
    "7": 190,
    "8": 190,
    "9": 190,
    "10": 190,
    "11": 190,
    "12": 190
   },
   "mobileHeights": {
    "1": 158,
    "2": 158,
    "3": 158,
    "4": 158,
    "5": 158,
    "6": 158,
    "7": 158,
    "8": 158,
    "9": 158,
    "10": 158,
    "11": 158,
    "12": 158
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "web:stamp-wall": {
  "sweet": 12,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 338/338/338/554/554/554/770/770/770/986/986/986/1202/1202/1202/1418/1418/1418/1634/1634/1634/1850/1850/1850px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 34,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 272px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 338,
    "2": 338,
    "3": 338,
    "4": 554,
    "5": 554,
    "6": 554,
    "7": 770,
    "8": 770,
    "9": 770,
    "10": 986,
    "11": 986,
    "12": 986,
    "13": 1202,
    "14": 1202,
    "15": 1202,
    "16": 1418,
    "17": 1418,
    "18": 1418,
    "19": 1634,
    "20": 1634,
    "21": 1634,
    "22": 1850,
    "23": 1850,
    "24": 1850
   },
   "mobileHeights": {
    "1": 353,
    "2": 617,
    "3": 880,
    "4": 1143,
    "5": 1406,
    "6": 1670,
    "7": 1933,
    "8": 2196,
    "9": 2459,
    "10": 2723,
    "11": 2986,
    "12": 3249,
    "13": 3512,
    "14": 3776,
    "15": 4039,
    "16": 4302,
    "17": 4565,
    "18": 4829,
    "19": 5092,
    "20": 5355,
    "21": 5618,
    "22": 5882,
    "23": 6145,
    "24": 6408
   },
   "itemW": 272,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:gallery-grid"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:gallery-grid（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:queue": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394/1455/1516/1577/1639px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394,
    "21": 1455,
    "22": 1516,
    "23": 1577,
    "24": 1639
   },
   "mobileHeights": {
    "1": 226,
    "2": 315,
    "3": 403,
    "4": 492,
    "5": 580,
    "6": 668,
    "7": 757,
    "8": 845,
    "9": 933,
    "10": 1022,
    "11": 1110,
    "12": 1199,
    "13": 1287,
    "14": 1375,
    "15": 1464,
    "16": 1552,
    "17": 1640,
    "18": 1729,
    "19": 1817,
    "20": 1906,
    "21": 1994,
    "22": 2082,
    "23": 2171,
    "24": 2259
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:order-status-list": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394/1455/1516/1577/1639px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394,
    "21": 1455,
    "22": 1516,
    "23": 1577,
    "24": 1639
   },
   "mobileHeights": {
    "1": 226,
    "2": 315,
    "3": 403,
    "4": 492,
    "5": 580,
    "6": 668,
    "7": 757,
    "8": 845,
    "9": 933,
    "10": 1022,
    "11": 1110,
    "12": 1199,
    "13": 1287,
    "14": 1375,
    "15": 1464,
    "16": 1552,
    "17": 1640,
    "18": 1729,
    "19": 1817,
    "20": 1906,
    "21": 1994,
    "22": 2082,
    "23": 2171,
    "24": 2259
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:payment-reconcile": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394/1455/1516/1577/1639px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394,
    "21": 1455,
    "22": 1516,
    "23": 1577,
    "24": 1639
   },
   "mobileHeights": {
    "1": 199,
    "2": 260,
    "3": 322,
    "4": 383,
    "5": 444,
    "6": 505,
    "7": 566,
    "8": 628,
    "9": 689,
    "10": 750,
    "11": 811,
    "12": 872,
    "13": 934,
    "14": 995,
    "15": 1056,
    "16": 1117,
    "17": 1178,
    "18": 1239,
    "19": 1301,
    "20": 1362,
    "21": 1423,
    "22": 1484,
    "23": 1545,
    "24": 1607
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:drilldown-table",
   "web:pagination"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:drilldown-table／web:pagination（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:purchase-list": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394/1455/1516/1577/1639px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394,
    "21": 1455,
    "22": 1516,
    "23": 1577,
    "24": 1639
   },
   "mobileHeights": {
    "1": 226,
    "2": 288,
    "3": 349,
    "4": 437,
    "5": 498,
    "6": 560,
    "7": 648,
    "8": 709,
    "9": 770,
    "10": 859,
    "11": 920,
    "12": 981,
    "13": 1069,
    "14": 1131,
    "15": 1192,
    "16": 1280,
    "17": 1341,
    "18": 1403,
    "19": 1491,
    "20": 1552,
    "21": 1613,
    "22": 1702,
    "23": 1763,
    "24": 1824
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:article-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:article-list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:shipping-export": {
  "sweet": 24,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 262/262/262/262/318/318/318/318/374/374/374/374/430/430/430/430/486/486/486/486/542/542/542/542px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 262,
    "2": 262,
    "3": 262,
    "4": 262,
    "5": 318,
    "6": 318,
    "7": 318,
    "8": 318,
    "9": 374,
    "10": 374,
    "11": 374,
    "12": 374,
    "13": 430,
    "14": 430,
    "15": 430,
    "16": 430,
    "17": 486,
    "18": 486,
    "19": 486,
    "20": 486,
    "21": 542,
    "22": 542,
    "23": 542,
    "24": 542
   },
   "mobileHeights": {
    "1": 252,
    "2": 308,
    "3": 364,
    "4": 420,
    "5": 476,
    "6": 532,
    "7": 588,
    "8": 644,
    "9": 700,
    "10": 756,
    "11": 812,
    "12": 868,
    "13": 924,
    "14": 980,
    "15": 1036,
    "16": 1092,
    "17": 1148,
    "18": 1204,
    "19": 1260,
    "20": 1316,
    "21": 1372,
    "22": 1428,
    "23": 1484,
    "24": 1540
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:data-table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:data-table（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:shortage-refund": {
  "sweet": 16,
  "soft": 24,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..24 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394/1455/1516/1577/1639px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394,
    "21": 1455,
    "22": 1516,
    "23": 1577,
    "24": 1639
   },
   "mobileHeights": {
    "1": 226,
    "2": 315,
    "3": 403,
    "4": 492,
    "5": 580,
    "6": 668,
    "7": 757,
    "8": 845,
    "9": 933,
    "10": 1022,
    "11": 1110,
    "12": 1199,
    "13": 1287,
    "14": 1375,
    "15": 1464,
    "16": 1552,
    "17": 1640,
    "18": 1729,
    "19": 1817,
    "20": 1906,
    "21": 1994,
    "22": 2082,
    "23": 2171,
    "24": 2259
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:form-steps"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:form-steps（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "web:toolbar": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 191/191/191/191/247/247/247/247/303/303/303/303/359/359/359/359/415/415/415/415px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 191,
    "5": 247,
    "6": 247,
    "7": 247,
    "8": 247,
    "9": 303,
    "10": 303,
    "11": 303,
    "12": 303,
    "13": 359,
    "14": 359,
    "15": 359,
    "16": 359,
    "17": 415,
    "18": 415,
    "19": 415,
    "20": 415
   },
   "mobileHeights": {
    "1": 159,
    "2": 215,
    "3": 271,
    "4": 327,
    "5": 383,
    "6": 439,
    "7": 495,
    "8": 551,
    "9": 607,
    "10": 663,
    "11": 719,
    "12": 775,
    "13": 831,
    "14": 887,
    "15": 943,
    "16": 999,
    "17": 1055,
    "18": 1111,
    "19": 1167,
    "20": 1223
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:tool-drawer": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 191/191/191/247/247/247/303/303/303/359/359/359/415/415/415/471/471/471/527/527px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 247,
    "5": 247,
    "6": 247,
    "7": 303,
    "8": 303,
    "9": 303,
    "10": 359,
    "11": 359,
    "12": 359,
    "13": 415,
    "14": 415,
    "15": 415,
    "16": 471,
    "17": 471,
    "18": 471,
    "19": 527,
    "20": 527
   },
   "mobileHeights": {
    "1": 159,
    "2": 215,
    "3": 271,
    "4": 327,
    "5": 383,
    "6": 439,
    "7": 495,
    "8": 551,
    "9": 607,
    "10": 663,
    "11": 719,
    "12": 775,
    "13": 831,
    "14": 887,
    "15": 943,
    "16": 999,
    "17": 1055,
    "18": 1111,
    "19": 1167,
    "20": 1223
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:cart-drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:cart-drawer（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:layer-list": {
  "sweet": 16,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 231/292/354/415/476/537/598/660/721/782/843/904/966/1027/1088/1149/1210/1271/1333/1394px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 231,
    "2": 292,
    "3": 354,
    "4": 415,
    "5": 476,
    "6": 537,
    "7": 598,
    "8": 660,
    "9": 721,
    "10": 782,
    "11": 843,
    "12": 904,
    "13": 966,
    "14": 1027,
    "15": 1088,
    "16": 1149,
    "17": 1210,
    "18": 1271,
    "19": 1333,
    "20": 1394
   },
   "mobileHeights": {
    "1": 226,
    "2": 315,
    "3": 403,
    "4": 492,
    "5": 580,
    "6": 668,
    "7": 757,
    "8": 845,
    "9": 933,
    "10": 1022,
    "11": 1110,
    "12": 1199,
    "13": 1287,
    "14": 1375,
    "15": 1464,
    "16": 1552,
    "17": 1640,
    "18": 1729,
    "19": 1817,
    "20": 1906
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:ledger-list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:ledger-list（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "web:export-sheet": {
  "sweet": 20,
  "soft": 20,
  "tiersEvidence": "E3",
  "tiersSource": "headless Chrome 逐件渲染量測（1440 寬，件數 1..20 高度 191/191/191/247/247/247/303/303/303/359/359/359/415/415/415/471/471/471/527/527px；sweet≤1200px／soft≤2400px 門檻定義 E4）",
  "density": {
   "axis": "item",
   "soft": 20,
   "hard": 48,
   "unit": "字/件",
   "evidence": "E3",
   "note": "中文實測字寬 16px（16px）×件寬桌機 840px／手機 335px，soft=手機一行、hard=桌機兩行上限 48 字（定義 E4）"
  },
  "raw": {
   "heights": {
    "1": 191,
    "2": 191,
    "3": 191,
    "4": 247,
    "5": 247,
    "6": 247,
    "7": 303,
    "8": 303,
    "9": 303,
    "10": 359,
    "11": 359,
    "12": 359,
    "13": 415,
    "14": 415,
    "15": 415,
    "16": 471,
    "17": 471,
    "18": 471,
    "19": 527,
    "20": 527
   },
   "mobileHeights": {
    "1": 159,
    "2": 215,
    "3": 271,
    "4": 327,
    "5": 383,
    "6": 439,
    "7": 495,
    "8": 551,
    "9": 607,
    "10": 663,
    "11": 719,
    "12": 775,
    "13": 831,
    "14": 887,
    "15": 943,
    "16": 999,
    "17": 1055,
    "18": 1111,
    "19": 1167,
    "20": 1223
   },
   "itemW": 840,
   "mobileItemW": 335,
   "overflowAt": []
  },
  "escalateTo": [
   "web:cart-drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 web:cart-drawer（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "fx:reveal-up": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:press-feedback": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:tabular-swap": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:thermal-receipt": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:stamp-drop": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 2 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:toast-rise": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:progress-transform": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:skeleton-screen"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:liquid-glider": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:focus-ring-travel"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:click-stepper": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:cascade-in": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hover-lift": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:underline-draw": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:fade-in": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 2 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:slide-left": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 3 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:scale-in": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:blur-in": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:skew-in": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:rotate-in": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:color-shift": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:border-draw": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:shadow-lift": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:marquee-once": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:clip-reveal": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:magnetic-hover": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:notification-bell-swing": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:long-press-ring": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:click-expand-inline": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:click-icon-morph": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:click-toggle-morph": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:cascade-enter": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 800ms 負載 800 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 800,
   "load": 800
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:mask-rise-enter": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 4×duration 800ms 負載 3200 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 4,
   "durationMs": 800,
   "load": 3200
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:enter-clip-circle": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:glass-edge-light": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:specular-beam"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:skeleton-screen": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 800ms 負載 800 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 800,
   "load": 800
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:paper-grain": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:vignette-focus": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:edge-fade-mask": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:specular-beam": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:icon-shift-hover": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:chip-invert-hover": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:fallback-reveal": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:portrait-blurfill": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:toolbar-flip": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:focus-ring-travel": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:dual-easing": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:velocity-projection": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 3×duration 240ms 負載 720 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 3,
   "durationMs": 240,
   "load": 720
  },
  "escalateTo": [
   "fx:dual-easing"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:photo-reel": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:scrollspy-rail": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:card-stack-scroll": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 800ms 負載 800 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 800,
   "load": 800
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:tracking-title": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 800ms 負載 800 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 800,
   "load": 800
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:mask-text-reveal": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 4×duration 800ms 負載 3200 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 4,
   "durationMs": 800,
   "load": 3200
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:caption-karaoke": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:activity-ribbon-scrub": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:shared-element": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 3×duration 800ms 負載 2400 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 3,
   "durationMs": 800,
   "load": 2400
  },
  "escalateTo": [
   "fx:cinema-crossfade"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:push-page-x": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 3×duration 800ms 負載 2400 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 3,
   "durationMs": 800,
   "load": 2400
  },
  "escalateTo": [
   "fx:cinema-crossfade"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:eye-visibility-toggle": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:avatar-tooltip-tilt": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:layered-parallax": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 3×duration 800ms 負載 2400 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 3,
   "durationMs": 800,
   "load": 2400
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:kinetic-weight": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:command-palette-enter": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:fluid-sheet": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:parallax-slow": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:route-progress-bar": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 800ms 負載 800 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 800,
   "load": 800
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:bubble-enter": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:delete-swallow-undo": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:focus-ring-travel"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:image-luma-label": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hotspot-marker-info": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:css-scroll-timeline": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:flip-layout": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:overscroll-rubber": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:particle-rays-aperture-limited": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 4×duration 800ms 負載 3200 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 4,
   "durationMs": 800,
   "load": 3200
  },
  "escalateTo": [
   "fx:golden-rain"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:enter-caption-bar": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:delete-undo-pill": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:magnifier": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 3 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:icon-shift-hover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hover-intent-delay": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:scroll-expand-media": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "strength 4×duration 800ms 負載 3200 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 4,
   "durationMs": 800,
   "load": 3200
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:counter-roll": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:grid-density-toggle": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:physics-magnetic-field": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:border-glow": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:specular-beam"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:grid-waterfall-enter": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:focus-return-dialog": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:search-expand-icon": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:grayscale-color-hover": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 1×duration 240ms 負載 240 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 1,
   "durationMs": 240,
   "load": 240
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:coverflow-wheel": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:inertia-scroll": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:island-copy": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:focus-ring-travel"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:magnet-guide": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:mistap-suppress": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hold-sweetspot": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:rhythm-golden": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:wax-seal-hold": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:precision-fader": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:typo-modular-scale": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:receipt-eject": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:color-anchor-text": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:font-proportion": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:typo-abbr-underline": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:typo-allcaps-tracking": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:axis-label": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:badge-text": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:typo-baseline-grid": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 3 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:breadcrumb": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:event-dot-preview": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:focus-ring-travel"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:heart-thump-btn": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:click-expand-inline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:player-quote": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:emotion-dot-glow": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:image-luma-label"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:galaxy-hover-dim": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:reticle-framing": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:portrait-blurfill"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:fisheye-dock": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:stagger-center": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:danmaku-lane-track": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:glass-degrade": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:specular-beam"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hero-glass-header": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:specular-beam"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:locked-camera": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:golden-rain": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:synth-audio": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:theme-palettes": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:image-luma-label"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:seasonal-particles": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:skeleton-shimmer": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:skeleton-screen"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:danmaku-collision-guard": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:codex-tabs": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:honors-wall": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:hud-score": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:panel-egg-fan-layout": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:card-formats": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:pure-mode": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:workshop-drawer": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:sticky-scoreboard": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:tab-indicator": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 240ms 負載 480 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 240,
   "load": 480
  },
  "escalateTo": [
   "fx:focus-ring-travel"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:highlighter-sweep": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:marquee": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 3 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:caster-subtitle": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:cutin-title": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:damage-popup": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:share-quote": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:memory-note": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:shortcut-hud": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:font-scale-system": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:chapter-rail": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:crowd-barrage": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:pointer-trail": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:swipe-slash": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:galaxy-orbit-inertia": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:winrate-line": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:watch-stack": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:scroll-observer": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:intent-browse": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:back-to-top": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:cinema-crossfade": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:fx-transition-family": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:crossfade-celebration": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:diagonal-wipe": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:iris-heartbeat": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:season-flip": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:one-beat-endframe": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 11 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:page-fade-rise": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:roller-wipe": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:same-frame-loop": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:cute-pop-overshoot": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:dual-easing"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:event-growth-mask": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 10 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:cascade-enter"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:layer-anim-state": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:chapter-letterbox": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:tracking-title"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:egg-unlock": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:grade-reveal": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:showcase-hop": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:galaxy-focus-push": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:seal-entrance": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:coverflow-inertia": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:card-stack-scroll"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:magnetic-snap": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:boss-smite": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 10 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:counter-parry": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:haptic-patterns": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:heartbeat-bpm": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:stabilize-compass": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:gyro-parallax": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:spring-overshoot": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:dual-easing"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:compare-opacity": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:portrait-blurfill"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:chibi-cast": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:polaroid-highlight": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:media-sphere": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:portrait-blurfill"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:photo-25d": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 10 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:portrait-blurfill"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:poster-export": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:reveal-up"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:smart-crop": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:portrait-blurfill"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "fx:svg-morph": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "strength 2×duration 800ms 負載 1600 實查錨定（欄位 E3、負載公式 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "strength": 2,
   "durationMs": 800,
   "load": 1600
  },
  "escalateTo": [
   "fx:toolbar-flip"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "效果同區塊過量改弱效果（E4 語意判讀）"
 },
 "node:card": {
  "sweet": 6,
  "soft": 7,
  "tiersEvidence": "E4",
  "tiersSource": "variants 7／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 7,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 7 校準實查 E3、語意選擇 E4）"
 },
 "node:card.media": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card.header": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:card.content": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 5 校準實查 E3、語意選擇 E4）"
 },
 "node:card.footer": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card.overlay": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-product": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-list": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 18 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-media": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-stat": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-person": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-form": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:card-variant-summary": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 10／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 10,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list": {
  "sweet": 3,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "variants 4／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 4,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "node:list.header": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 16
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:list.group": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 16
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:list.item": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list.leading": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 5／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 5,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list.content": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:list.trailing": {
  "sweet": 1,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 5／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 5,
   "fields": 16
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:list.state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list-variant-product": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list-variant-order": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list-variant-message": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:list-variant-generic": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 16 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 16
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button": {
  "sweet": 6,
  "soft": 6,
  "tiersEvidence": "E4",
  "tiersSource": "variants 6／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 6,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:button.leading": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button.label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button.trailing": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button.badge": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button.state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-primary": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-secondary": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-ghost": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-danger": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-icon-only": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:button-variant-fab": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 7／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 7,
   "fields": 11
  },
  "escalateTo": [
   "node:button"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:button（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav": {
  "sweet": 6,
  "soft": 7,
  "tiersEvidence": "E4",
  "tiersSource": "variants 7／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 7,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 7 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.brand": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.item": {
  "sweet": 1,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 5／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 5,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 6 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.icon": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.badge": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.action": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:nav.search": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-topbar": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-sidebar": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-bottom-tabs": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-breadcrumb": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-tabs": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-pagination": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:nav-variant-footer": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 13 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 13
  },
  "escalateTo": [
   "node:nav"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav（目標 hard 7＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input": {
  "sweet": 8,
  "soft": 9,
  "tiersEvidence": "E4",
  "tiersSource": "variants 9／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 9,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:list.header"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list.header（目標 hard 12＞來源 9 校準實查 E3、語意選擇 E4）"
 },
 "node:input.label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.control": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.prefix": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.suffix": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.helper": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.error": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input.counter": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-text": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-textarea": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-select": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-checkbox": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-radio": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-switch": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-search": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-number": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:input-variant-file": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 8／dataFields 21 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 8,
   "fields": 21
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form": {
  "sweet": 4,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "variants 4／states 6／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 4,
   "states": 6,
   "fields": 14
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 6 校準實查 E3、語意選擇 E4）"
 },
 "node:form.header": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form.group": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 14
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:form.fields": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 14
  },
  "escalateTo": [
   "node:card"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:card（目標 hard 7＞來源 6 校準實查 E3、語意選擇 E4）"
 },
 "node:form.actions": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form.status": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form-variant-standard": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form-variant-grouped": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form-variant-steps": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:form-variant-inline": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 6／dataFields 14 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 6,
   "fields": 14
  },
  "escalateTo": [
   "node:form"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:form（目標 hard 6＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress": {
  "sweet": 3,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "variants 3／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 3,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 16 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.percentage": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.track": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.bar": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.marks": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:progress.tooltip": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress-variant-standard": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress-variant-inverse": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:progress-variant-reading": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal": {
  "sweet": 3,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "variants 4／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 4,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "node:modal.backdrop": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal.dialog": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal.header": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal.body": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal.footer": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal-variant-standard": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal-variant-centered": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal-variant-fluid": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:modal-variant-danger": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:modal"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:modal（目標 hard 4＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast": {
  "sweet": 4,
  "soft": 5,
  "tiersEvidence": "E4",
  "tiersSource": "variants 5／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 5,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:nav.item"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav.item（目標 hard 6＞來源 5 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.icon": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.message": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.action": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.close": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.progress": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast.stack": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 3 校準實查 E3、語意選擇 E4）"
 },
 "node:toast-variant-success": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast-variant-error": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast-variant-warning": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast-variant-info": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:toast-variant-undo": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 11 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 11
  },
  "escalateTo": [
   "node:toast"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:toast（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search": {
  "sweet": 4,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "variants 4／states 4／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 4,
   "states": 4,
   "fields": 22
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 8 校準實查 E3、語意選擇 E4）"
 },
 "node:search.field": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search.clear": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search.suggest": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search.filter": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search.sort": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 5 校準實查 E3、語意選擇 E4）"
 },
 "node:search.result-count": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search.state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search-variant-simple": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search-variant-with-filter": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search-variant-with-suggest": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:search-variant-toolbar": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 22 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 22
  },
  "escalateTo": [
   "node:search"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:search（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography": {
  "sweet": 7,
  "soft": 8,
  "tiersEvidence": "E4",
  "tiersSource": "variants 8／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 8,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:input"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:input（目標 hard 9＞來源 8 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.display": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.heading": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.title": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 10 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.body": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.caption": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 9 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.meta": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 10 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography.label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-display": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-heading": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-title": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-body": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-caption": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-meta": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:typography-variant-numeric": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:typography"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:typography（目標 hard 8＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table": {
  "sweet": 5,
  "soft": 5,
  "tiersEvidence": "E4",
  "tiersSource": "variants 5／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 5,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 20 校準實查 E3、語意選擇 E4）"
 },
 "node:table.caption": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table.head": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 8 校準實查 E3、語意選擇 E4）"
 },
 "node:table.body": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table.row": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table.cell": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table.footer": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table-variant-standard": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table-variant-comparison": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table-variant-pricing": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table-variant-matrix": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:table-variant-drilldown": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 9
  },
  "escalateTo": [
   "node:table"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:table（目標 hard 20＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker": {
  "sweet": 6,
  "soft": 6,
  "tiersEvidence": "E4",
  "tiersSource": "variants 6／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 6,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:list"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:list（來源已達同域最大容量 hard 24，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "node:picker.label": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker.options": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker.option": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker.selected": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker.helper": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-option": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-time": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-person": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-tier": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-seat": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:picker-variant-date": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:picker"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:picker（目標 hard 24＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline": {
  "sweet": 4,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "variants 4／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 8 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 4,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline.rail": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline.node": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline.content": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline.meta": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline.state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline-variant-vertical": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline-variant-steps": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline-variant-schedule": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:timeline-variant-scene": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 9
  },
  "escalateTo": [
   "node:timeline"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:timeline（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media": {
  "sweet": 6,
  "soft": 6,
  "tiersEvidence": "E4",
  "tiersSource": "variants 6／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 6,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:progress"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:progress（目標 hard 16＞來源 12 校準實查 E3、語意選擇 E4）"
 },
 "node:media.frame": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 5 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media.media": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media.caption": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media.controls": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media.state": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 3／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 3,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-video": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-carousel": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-compare": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-hotspot": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-lightbox": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 13 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:media-variant-wall": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 4／dataFields 10 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 14 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 4,
   "fields": 10
  },
  "escalateTo": [
   "node:media"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:media（目標 hard 12＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer": {
  "sweet": 4,
  "soft": 5,
  "tiersEvidence": "E4",
  "tiersSource": "variants 5／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 7 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 5,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:nav.item"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:nav.item（目標 hard 6＞來源 5 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer.backdrop": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer.panel": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer.header": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 1／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 1,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer.body": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer.footer": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 6 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 2 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer-variant-standard": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer-variant-cart": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 16 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer-variant-detail": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer-variant-tool": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 15 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "node:drawer-variant-panel": {
  "sweet": 1,
  "soft": 1,
  "tiersEvidence": "E4",
  "tiersSource": "variants 0／states 2／dataFields 9 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 17 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "variants": 0,
   "states": 2,
   "fields": 9
  },
  "escalateTo": [
   "node:drawer"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 node:drawer（目標 hard 5＞來源 1 校準實查 E3、語意選擇 E4）"
 },
 "scene:cover": {
  "sweet": 3,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "slots 5／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 5,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（來源已達同域最大容量 hard 5，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "scene:month-theme": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 5／fx 3 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 5,
   "fx": 3
  },
  "escalateTo": [
   "scene:cover"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:cover（來源已達同域最大容量 hard 5，改用同級清單型態；校準實查 E3、語意選擇 E4）"
 },
 "scene:concert": {
  "sweet": 1,
  "soft": 2,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 3 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 3
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:awards-open": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:award": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:identity": {
  "sweet": 4,
  "soft": 4,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 0 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 0
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:ear-age": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:stickerbook": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:albums": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:outro": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:artist-era": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:artist-share": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:year-shape": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:year-heatmap": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:artist-bump": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:year-pareto": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:chapter-card": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:lyric-card": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 },
 "scene:year-numbers": {
  "sweet": 2,
  "soft": 3,
  "tiersEvidence": "E4",
  "tiersSource": "slots 4／fx 2 實查錨定（欄位 E3、錨定規則 E4）",
  "density": {
   "axis": "item",
   "soft": 10,
   "hard": 17,
   "unit": "字/件",
   "evidence": "E4",
   "note": "中文實測字寬 16px（16px）推段落寬字數，標籤實查 4 字（字寬 E3、定義 E4）"
  },
  "raw": {
   "slots": 4,
   "fx": 2
  },
  "escalateTo": [
   "scene:month-theme"
  ],
  "escalateEvidence": "E4",
  "escalateNote": "超過天花板改用 scene:month-theme（目標 hard 5＞來源 4 校準實查 E3、語意選擇 E4）"
 }
};
export const CAPACITY_MEASURED_STATS = {
 "total": 582,
 "webMeasured": 183,
 "tiersE3": 183,
 "densityE3": 183,
 "escalateOk": 510,
 "escalateCeiling": 72,
 "charW": 16,
 "sweetBudgetPx": 1200,
 "softBudgetPx": 2400,
 "tiersDiffFromDerivation": 301
};
