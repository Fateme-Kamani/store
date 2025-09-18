"use client";

import { createContext, useReducer } from "react";

import RedmiNote14 from "../../public/images/mobile/RedmiNote14.jpg";
import GalaxyA06 from "../../public/images/mobile/GalaxyA06.jpg";
import GalaxyS25 from "../../public/images/mobile/GalaxyS25.jpg";
import nokia130 from "../../public/images/mobile/nokia130.jpg";
import iPhone16 from "../../public/images/mobile/iPhone16.jpg";
import nokia3210 from "../../public/images/mobile/nokia3210.jpg";
import daftar100 from "../../public/images/tahrir/daftar100.jpg";
import daftar40 from "../../public/images/tahrir/daftar40.jpg";
import bag from "../../public/images/tahrir/redBag.jpg";
import laptop from "../../public/images/laptop/laptop1.png";
import laptop2 from "../../public/images/laptop/laptop2.png";
import laptop3 from "../../public/images/laptop/laptop3.png";
import printer from "../../public/images/digital/printer.png";
import home1 from "../../public/images/home/home1.jpg";
import gas from "../../public/images/barghi/gas.jpg";
import motor from "../../public/images/motor/motor.jpg";
import noghre from "../../public/images/gold/noghre.jpg";
import coin from "../../public/images/book/coin.jpg";
import shaker from "../../public/images/sport/shaker.jpg";
import saffron from "../../public/images/market/saffron.jpg";
import reno from "../../public/images/baby/reno.jpg";
import shoes from "../../public/images/poshak/shoes.jpg";
import wrench from "../../public/images/abzar/wrench.jpg";
import rice from "../../public/images/boomi/rice.jpg";

const initialState = {
  products: [
    {
      id: 1,
      name: "گوشی شیائومی Redmi Note 14",
      image: RedmiNote14,
      price: "17014400",
      category: "mobile",
      description:
        "گوشی شیائومی Redmi Note 14 4G رجیستر‌شده دو سیم‌کارت 256 گیگابایت با رم 8 گیگابایت",
    },
    {
      id: 2,
      name: "گوشی سامسونگ Galaxy A06",
      image: GalaxyA06,
      price: "8250000",
      category: "mobile",
      description:
        "گوشی سامسونگ Galaxy A06 رجیستر‌شده دو سیم‌کارت 128 گیگابایت با رم 6 گیگابایت - به همراه شارژر 25 وات سامسونگ",
    },
    {
      id: 3,
      name: "گوشی سامسونگ Galaxy S25 Ultra",
      image: GalaxyS25,
      price: "107900000",
      category: "mobile",
      description:
        "گوشی سامسونگ Galaxy S25 Ultra رجیستر‌شده دو سیم‌کارت 256 گیگابایت با رم 12 گیگابایت - پک ویتنام",
    },
    {
      id: 4,
      name: "گوشی نوکیا 130 2023 ",
      image: nokia130,
      price: "2300000",
      category: "mobile",
      description:
        "گوشی نوکیا 130 2023 رجیستر‌شده دو سیم‌کارت - مونتاژ ایران تحت لیسانس نوکیا",
    },
    {
      id: 5,
      name: "گوشی اپل iPhone 16 CH ",
      image: iPhone16,
      price: "93700000",
      category: "mobile",
      description:
        "گوشی اپل iPhone 16 CH رجیستر‌شده دو سیم‌کارت 128 گیگابایت با رم 8 گیگابایت - به همراه شارژر",
    },
    {
      id: 6,
      name: "گوشی (2024) 3210 نوکیا ",
      image: nokia3210,
      price: "3500000",
      category: "mobile",
      description:
        "گوشی (2024) 3210 نوکیا رجیستر‌شده دو سیم‌کارت 128 مگابایت با رم 64 مگابایت - مونتاژ ایران تحت لیسانس نوکیا",
    },
    {
      id: 7,
      name: "دفتر مشق 100 برگ گلبرگ",
      image: daftar100,
      price: "170000",
      category: "tahrir",
      description:
        "برگه های دفتر از کاغذ مرغوب 70 گرمی اندونزی انتخاب شده که دارای سطحی صاف ، نرم و ضخامتی استاندارد می باشد . خطوط دفتر به لحاظ چاپ از رنگ،کیفیت و دقتی عالی برخوردار است و رنگ خطوط دودی است. جلد دفتر از مقوای ضخیم گلاسه که با طلق پرس شده،تشکیل گردیده و سبب شده سطح جلد در مقابل سایش و مایعات محافظت شود و به راحتی تمیز گردد و همچنین مقاومتی مناسب در برابر خم شدن داشته باشد . این نوع جلد،عمر استفاده دفتر را نسبت به سایر مدل ها افزایش داده است - تصویر جلد به لحاظ کیفیت تصویر و چاپ،براق و ممتاز می باشد و تصویر پشت جلد همان تصویر روی جلد است. سیم استفاده شده در دفتر از نوع فلزی با رنگ نقره ای است و اندازه ای مناسب با تعداد برگه ها دارد تا به راحتی و بدون گیر کردن ورق در آن بچرخد .",
    },
    {
      id: 8,
      name: "دفتر مشق 40 برگ پیتیکو",
      image: daftar40,
      price: "75000",
      category: "tahrir",
      description: "دفتر مشق 40 برگ پیتیکو مدل خرگوش و پاییز",
    },
    {
      id: 9,
      name: "کوله پشتی مدرسه",
      image: bag,
      price: "1232500",
      category: "tahrir",
      description:
        "در بحث فنی این کوله به سایز استاندارد  اشاره میکنیم که با فضای داخلی مناسب و تعدد جیب در سایز ها و ابعاد مختلف هر نیازی رو پاسخگو میباشد و قطعا برای جایگذاری وسایل مشکلی نخواهید داشت این کار با افتخار تولید کشور عزیزمون ایران هست و با قیمتی مناسب با هر گونه کار وارداتی رقابت خواهد کرد",
    },
    {
      id: 10,
      name: "لپ تاپ 16 اینچی ایسوس",
      image: laptop,
      title: "لپ تاپ",
      price: "497899000",
      category: "laptop",
      description:
        "لپ تاپ 16 اینچی ایسوس مدل ROG Zephyrus G16 (2025) GU605CX-Core Ultra 9 285H-64GB LPDDR5X 7467MHz-1TB SSD-RTX5090 24GB-2.5K OLED 240Hz",
    },
    {
      id: 11,
      name: "لپ‌تاپ لنوو مدل IdeaPad ",
      image: laptop2,
      price: "29212500",
      category: "laptop",
      description:
        "لپ‌تاپ لنوو مدل IdeaPad 1 15IJL7 با پردازنده Celeron N4500، رم DDR4 4GB با فرکانس 2933MHz، حافظه SSD با ظرفیت 256GB، نمایشگر 15.6 اینچ TN با وضوح Full HD",
    },
    {
      id: 12,
      name: "لپ‌تاپ لنوو مدل  Slim ",
      image: laptop3,
      price: "19899000",
      category: "laptop",
      description:
        "لپ‌تاپ لنوو مدل IdeaPad Slim 3 15IRU8 با پردازنده Core i3-1315U، رم LPDDR5 8GB با فرکانس 4800MHz، حافظه SSD با ظرفیت 256GB، نمایشگر 15.6 اینچ TFT با وضوح Full HD",
    },
    {
      id: 13,
      name: "پرینتر اپسون رنگی سه کاره",
      image: printer,
      title: "کالای دیجیتال",
      price: "16500000",
      category: "digital",
      description:
        "پرینتر اپسون رنگی سه کاره با چاپ جوهرافشان مدل EcoTank L3250، سایز چاپ A4، قابلیت چاپ بدون حاشیه، مناسب برای چاپ تصاویر، مجهز به پورت USB، اینترنت بی‌سیم WiFi و WIFI DIRECT",
    },
    {
      id: 14,
      name: "سرویس قاشق و چنگال",
      image: home1,
      title: "خانه و آشپزخانه",
      price: "1749000",
      category: "home",
      description: "سرویس قاشق و چنگال 24 پارچه آمفا مدل 2027",
    },
    {
      id: 15,
      name: "اجاق گاز صفحه‌ای 5 شعله",
      image: gas,
      title: "لوازم خانگی برقی",
      price: "9069000",
      category: "electric",
      description:
        "اجاق گاز صفحه‌ای 5 شعله اخوان مدل GI-35 NP، دارای فندک اتوماتیک، جنس صفحه شیشه، محافظ ترموکوپل",
    },
    {
      id: 16,
      name: "موتورسیکلت Scooter",
      image: motor,
      title: "خودرو و موتور سیکلت",
      price: "71500000",
      category: "motor",
      description:
        "موتورسیکلت Scooter تک سیلندر برقی دارویت مدل LS01 با گیربکس اتوماتیک، دارای صفحه نمایش دیجیتال، رینگ از جنس فولاد و خنک کننده موتور برقی، تولید سال 1404 و کشور ایران",
    },
    {
      id: 17,
      name: "شمش نقره",
      image: noghre,
      title: "طلا و نقره",
      price: "44300000",
      category: "gold",
      description: "شمش نقره توکنیکو مدل BFT-250",
    },
    {
      id: 18,
      name: "جا سکه ای",
      image: coin,
      title: "کتاب و هنر",
      price: "800000",
      category: "book",
      description: "جا سکه ای خاتم کاری مدل نقاشی گل و مرغ",
    },
    {
      id: 19,
      name: "شیکر برقی",
      image: shaker,
      title: "ورزش و سغر",
      price: "1997500",
      category: "sport",
      description: "شیکر برقی مدل BL-116 ظرفیت 0.380 لیتر",
    },
    {
      id: 20,
      name: "پودر زعفران",
      image: saffron,
      title: "سوپر مارکت آنلاین",
      price: "1516100",
      category: "market",
      description: "پودر زعفران بهرامن - 5 گرم",
    },
    {
      id: 21,
      name: "ماشین بازی طرح رنو 5",
      image: reno,
      title: "اسباب بازی ، کودک، نوزاد",
      price: "449000",
      category: "baby",
      description:
        "این محصول ساخته شده از روی خودروی رنو 5 است که دارای بدنه ی فلزی و زیره ی پلاستیکی و جزییات زیباست که دارا بودن سیستم صوتی که صدای ماشین است و با فشردن چرخ های جلو صدا را به همراه روشنایی چراغ های جلو فعال میکند و باعث حداکثر لذت هنگام بازی با آن می شود.",
    },
    {
      id: 22,
      name: "کفش روزمره",
      image: shoes,
      title: "مد و پوشاک",
      price: "1097000",
      category: "clothing",
      description: "کفش روزمره مردانه مدل PR14",
    },
    {
      id: 23,
      name: "آچار فیلر",
      image: wrench,
      title: "ابزار آلات و تجهیزات",
      price: "180000",
      category: "abzar",
      description: "مجموعه 20 عددی آچار فیلر بلات کد B20",
    },
    {
      id: 24,
      name: "برنج ایرانی دم سیاه",
      image: rice,
      title: "محصولات بومی و محلی",
      price: "1350000",
      category: "boomi",
      description:
        "برنج دمسیاه سنتی فاخر ایرانی انتخابی بی‌نظیر برای دوستداران طعم و عطر اصیل برنج شمال است. اگر به دنبال خرید برنج ایرانی با قیمت مناسب هستید، این محصول می‌تواند بهترین انتخاب شما باشد. این برنج به‌طور کامل در شالیزارهای حاصل‌خیز گیلان کشت شده و با روش سنتی هیزمی خشک شده است. فرآیند خشک‌کردن با هیزم باعث ایجاد یک بوی طبیعی و ملایم هیزم در برنج می‌شود که در حین پخت به‌طور متعادل در فضا پخش شده و پس از پخت، عطر و طعم خالص و دلنشین برنج دمسیاه را حفظ می‌کند. دانه‌های بلند و خوش‌پخت این برنج پس از پخت، قد می‌کشند و با بافتی نرم و طعمی ماندگار، سفره‌ای اصیل و مجلسی برای شما فراهم می‌کنند. برای کسانی که به دنبال قیمت برنج ایرانی و کیفیت بالا هستند، برنج دمسیاه فاخر ایرانی یک انتخاب مطمئن است. این برنج بدون استفاده از مواد شیمیایی، به روش طبیعی و با دقت بالا تهیه شده تا علاوه بر کیفیت، ارزش غذایی خود را حفظ کند. این محصول مناسب مهمانی‌ها، مراسم و مصرف روزمره است و با پختی یکدست و ماندگاری عطر، تجربه‌ای شبیه به برنج‌های قدیمی و ناب شمال را به شما هدیه می‌دهد.",
    },
  ],
};

const initialStateCart = {
  cart: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return {
        ...state,
        products: action.payload,
      };
    default:
      return state;
  }
};
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const hasProduct = state.cart.find((p) => p.id === action.payload.id)
        ? true
        : false;

      state.cart = hasProduct
        ? state.cart.map((p) =>
            p.id === action.payload.id ? { ...p, qty: p.qty + 1 } : p
          )
        : [...state.cart, { ...action.payload, qty: 1 }];

      return {
        ...state,
        cart: state.cart,
      };

    case "DELETE_CART":
      return {
        ...state,
        cart: [],
      };

    case "INCREMENT":
      return {
        ...state,
        cart: state.cart.map((p) =>
          p.id === action.payload.id ? { ...p, qty: p.qty + 1 } : p
        ),
      };

    case "DECREMENT":
      const disiredItem = state.cart.find((p) => p.id === action.payload.id);
      return {
        ...state,
        cart:
          disiredItem.qty >= 1
            ? state.cart.map((p) =>
                p.id === action.payload.id ? { ...p, qty: p.qty - 1 } : p
              )
            : [...state.cart],
      };

    case "DELETE_ITEM":
      const newCart = state.cart.filter((p) => p.id !== action.payload.id);
      return {
        ...state,
        cart: newCart,
      };

    default:
      return state;
  }
};

export const UserContext = createContext();

export default function CartContext({ children }) {
  const [list, dispatch] = useReducer(reducer, initialState);
  const [basket, dispatchCart] = useReducer(cartReducer, initialStateCart);

  const userCtx = {
    sabadContex: list,
    dispatchContext: dispatch,
    basket: basket,
    dispatchCart: dispatchCart,
  };

  return (
    <UserContext.Provider value={userCtx}>{children}</UserContext.Provider>
  );
}
