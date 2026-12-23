export type MenuItem = { id: string; name: string; ruName?: string; enName?: string; price: number; image: string; isNew?: boolean }
export type MenuCategory = { id: string; name: string; ru: string; image: string; items: MenuItem[] }

export const menu: MenuCategory[] = [
  {
    "id": "issiq-ichimliklar",
    "name": "Issiq ichimliklar",
    "ru": "Горячие напитки",
    "image": "/menu/cat-issiq-ichimliklar.jpg",
    "items": [
      {
        "id": "jasmin-choyi",
        "name": "Jasmin choyi",
        "price": 15000,
        "image": "/menu/jasmin-choyi.jpg"
      },
      {
        "id": "rezavorli-choy",
        "name": "Rezavorli choy",
        "price": 30000,
        "image": "/menu/rezavorli-choy.jpg"
      },
      {
        "id": "mojito-choyi",
        "name": "Mojito choyi",
        "price": 25000,
        "image": "/menu/mojito-choyi.jpg"
      },
      {
        "id": "qulupnayli-choy",
        "name": "Qulupnayli choy",
        "price": 25000,
        "image": "/menu/qulupnayli-choy.jpg"
      },
      {
        "id": "marakuyali-choy",
        "name": "Marakuyali choy",
        "price": 25000,
        "image": "/menu/marakuyali-choy.jpg"
      },
      {
        "id": "zanjabilli-choy",
        "name": "Zanjabilli choy",
        "price": 30000,
        "image": "/menu/zanjabilli-choy.jpg"
      },
      {
        "id": "malinali-choy",
        "name": "Malinali choy",
        "price": 40000,
        "image": "/menu/malinali-choy.jpg"
      },
      {
        "id": "apelsinli-choy",
        "name": "Apelsinli choy",
        "price": 25000,
        "image": "/menu/apelsinli-choy.jpg"
      },
      {
        "id": "sutli-ulun-choyi",
        "name": "Sutli Ulun choyi",
        "price": 15000,
        "image": "/menu/sutli-ulun-choyi.jpg"
      },
      {
        "id": "mevali-choy",
        "name": "Mevali choy",
        "price": 45000,
        "image": "/menu/mevali-choy.jpg"
      }
    ]
  },
  {
    "id": "qahva",
    "name": "Qahva",
    "ru": "Кофе",
    "image": "/menu/cat-qahva.jpg",
    "items": [
      {
        "id": "ays-frappuchino-qulupnay",
        "name": "Ays frappuchino (qulupnay)",
        "price": 30000,
        "image": "/menu/ays-frappuchino-qulupnay.jpg"
      },
      {
        "id": "gollandcha-qahva",
        "name": "Gollandcha qahva",
        "price": 20000,
        "image": "/menu/gollandcha-qahva.jpg"
      },
      {
        "id": "kapuchino",
        "name": "Kapuchino",
        "price": 30000,
        "image": "/menu/kapuchino.jpg"
      },
      {
        "id": "ays-kofe",
        "name": "Ays kofe",
        "price": 35000,
        "image": "/menu/ays-kofe.jpg"
      },
      {
        "id": "shokoladli-kapuchino",
        "name": "Shokoladli kapuchino",
        "price": 35000,
        "image": "/menu/shokoladli-kapuchino.jpg"
      },
      {
        "id": "espresso",
        "name": "Espresso",
        "price": 25000,
        "image": "/menu/espresso.jpg"
      },
      {
        "id": "latte",
        "name": "Latte",
        "price": 30000,
        "image": "/menu/latte.jpg"
      },
      {
        "id": "amerikano",
        "name": "Amerikano",
        "price": 25000,
        "image": "/menu/amerikano.jpg"
      },
      {
        "id": "ays-frappuchino",
        "name": "Ays frappuchino",
        "price": 35000,
        "image": "/menu/ays-frappuchino.jpg"
      }
    ]
  },
  {
    "id": "kokteyllar",
    "name": "Kokteyllar va ichimliklar",
    "ru": "Коктейли и напитки",
    "image": "/menu/cat-kokteyllar.jpg",
    "items": [
      {
        "id": "sabzi-fresh",
        "name": "Sabzi fresh",
        "price": 15000,
        "image": "/menu/sabzi-fresh.jpg"
      },
      {
        "id": "banan-milksheyk",
        "name": "Banan milksheyk",
        "price": 25000,
        "image": "/menu/banan-milksheyk.jpg"
      },
      {
        "id": "moviy-laguna",
        "name": "Moviy laguna",
        "price": 25000,
        "image": "/menu/moviy-laguna.jpg"
      },
      {
        "id": "sabzi-olma-fresh",
        "name": "Sabzi-olma fresh",
        "price": 25000,
        "image": "/menu/sabzi-olma-fresh.jpg"
      },
      {
        "id": "qulupnay-milksheyk",
        "name": "Qulupnay milksheyk",
        "price": 25000,
        "image": "/menu/qulupnay-milksheyk.jpg"
      },
      {
        "id": "shokolad-milksheyk",
        "name": "Shokolad milksheyk",
        "price": 30000,
        "image": "/menu/shokolad-milksheyk.jpg"
      },
      {
        "id": "olma-apelsin-fresh",
        "name": "Olma-apelsin fresh",
        "price": 40000,
        "image": "/menu/olma-apelsin-fresh.jpg"
      },
      {
        "id": "tropik-kokteyl",
        "name": "Tropik kokteyl",
        "price": 45000,
        "image": "/menu/tropik-kokteyl.jpg"
      },
      {
        "id": "yamayka-kokteyli",
        "name": "Yamayka kokteyli",
        "price": 48000,
        "image": "/menu/yamayka-kokteyli.jpg"
      },
      {
        "id": "tarxun",
        "name": "Tarxun",
        "price": 30000,
        "image": "/menu/tarxun.jpg"
      },
      {
        "id": "bubble-gum-kokteyli",
        "name": "Bubble gum kokteyli",
        "price": 45000,
        "image": "/menu/bubble-gum-kokteyli.jpg"
      },
      {
        "id": "shmel-kokteyli",
        "name": "Shmel kokteyli",
        "price": 50000,
        "image": "/menu/shmel-kokteyli.jpg"
      },
      {
        "id": "malina-milksheyk",
        "name": "Malina milksheyk",
        "price": 25000,
        "image": "/menu/malina-milksheyk.jpg"
      },
      {
        "id": "maymunjon-kokteyli",
        "name": "Maymunjon kokteyli",
        "price": 35000,
        "image": "/menu/maymunjon-kokteyli.jpg"
      },
      {
        "id": "mango-marakuya-smuzi",
        "name": "Mango-marakuya smuzi",
        "price": 40000,
        "image": "/menu/mango-marakuya-smuzi.jpg"
      },
      {
        "id": "mojito",
        "name": "Mojito",
        "price": 30000,
        "image": "/menu/mojito.jpg"
      },
      {
        "id": "olma-fresh",
        "name": "Olma fresh",
        "price": 25000,
        "image": "/menu/olma-fresh.jpg"
      },
      {
        "id": "blue-hawaii-kokteyli",
        "name": "Blue Hawaii kokteyli",
        "price": 25000,
        "image": "/menu/blue-hawaii-kokteyli.jpg"
      },
      {
        "id": "tarxun-limonad",
        "name": "Tarxun limonad",
        "price": 60000,
        "image": "/menu/tarxun-limonad.jpg"
      },
      {
        "id": "qulupnayli-mojito",
        "name": "Qulupnayli mojito",
        "price": 30000,
        "image": "/menu/qulupnayli-mojito.jpg"
      },
      {
        "id": "apelsin-fresh",
        "name": "Apelsin fresh",
        "price": 45000,
        "image": "/menu/apelsin-fresh.jpg"
      },
      {
        "id": "bubble-gum-milksheyk",
        "name": "Bubble gum milksheyk",
        "price": 25000,
        "image": "/menu/bubble-gum-milksheyk.jpg"
      },
      {
        "id": "mermaid-kokteyli",
        "name": "Mermaid kokteyli",
        "price": 45000,
        "image": "/menu/mermaid-kokteyli.jpg"
      }
    ]
  },
  {
    "id": "yangi-salatlar",
    "name": "Yangi salatlar",
    "ru": "Новые салаты",
    "image": "/menu/cat-yangi-salatlar.jpg",
    "items": [
      {
        "id": "qoziqorinli-salat",
        "name": "Qo‘ziqorinli salat",
        "price": 45000,
        "image": "/menu/qoziqorinli-salat.jpg"
      },
      {
        "id": "tbilisi-salati",
        "name": "Tbilisi salati",
        "price": 65000,
        "image": "/menu/tbilisi-salati.jpg"
      },
      {
        "id": "brokkolili-qarsildoq-salat",
        "name": "Brokkolili qarsildoq salat",
        "price": 35000,
        "image": "/menu/brokkolili-qarsildoq-salat.jpg"
      },
      {
        "id": "til-siri",
        "name": "Til siri",
        "price": 60000,
        "image": "/menu/til-siri.jpg"
      },
      {
        "id": "oshpazdan-salat",
        "name": "Oshpazdan salat",
        "price": 40000,
        "image": "/menu/oshpazdan-salat.jpg"
      },
      {
        "id": "oltin-kurtak",
        "name": "Oltin kurtak",
        "price": 60000,
        "image": "/menu/oltin-kurtak.jpg"
      },
      {
        "id": "shirin-tarix",
        "name": "Shirin tarix",
        "price": 40000,
        "image": "/menu/shirin-tarix.jpg"
      }
    ]
  },
  {
    "id": "shashliklar",
    "name": "O‘zbek shashliklari",
    "ru": "Узбекские шашлыки",
    "image": "/menu/cat-shashliklar.jpg",
    "items": [
      {
        "id": "mol-goshti-shashlik-140-g",
        "name": "Mol go‘shti shashlik (140 g)",
        "price": 45000,
        "image": "/menu/mol-goshti-shashlik-140-g.jpg"
      },
      {
        "id": "tovuq-shashlik-260-g",
        "name": "Tovuq shashlik (260 g)",
        "price": 25000,
        "image": "/menu/tovuq-shashlik-260-g.jpg"
      },
      {
        "id": "qoy-goshti-shashlik-140-g",
        "name": "Qo‘y go‘shti shashlik (140 g)",
        "price": 50000,
        "image": "/menu/qoy-goshti-shashlik-140-g.jpg"
      },
      {
        "id": "gijduvon-shashlik",
        "name": "G‘ijduvon shashlik",
        "price": 21000,
        "image": "/menu/gijduvon-shashlik.jpg"
      },
      {
        "id": "qanotcha-shashlik",
        "name": "Qanotcha shashlik",
        "price": 45000,
        "image": "/menu/qanotcha-shashlik.jpg"
      },
      {
        "id": "shashlik-set-2-kishilik",
        "name": "Shashlik-set, 2 kishilik",
        "price": 200000,
        "image": "/menu/shashlik-set-2-kishilik.jpg"
      },
      {
        "id": "assorti-shashlik",
        "name": "Assorti shashlik",
        "price": 50000,
        "image": "/menu/assorti-shashlik.jpg"
      },
      {
        "id": "qiyma-shashlik-130-g",
        "name": "Qiyma shashlik (130 g)",
        "price": 35000,
        "image": "/menu/qiyma-shashlik-130-g.jpg"
      }
    ]
  },
  {
    "id": "yum-cha",
    "name": "Yum Cha desertlari",
    "ru": "Десерты Yum Cha",
    "image": "/menu/cat-yum-cha.jpg",
    "items": [
      {
        "id": "yum-cha-choko",
        "name": "Yum Cha Choko",
        "price": 60000,
        "image": "/menu/yum-cha-choko.jpg"
      },
      {
        "id": "pistali-yum-cha",
        "name": "Pistali Yum Cha",
        "price": 50000,
        "image": "/menu/pistali-yum-cha.jpg"
      },
      {
        "id": "yum-cha",
        "name": "Yum Cha",
        "price": 55000,
        "image": "/menu/yum-cha.jpg"
      }
    ]
  },
  {
    "id": "salatlar",
    "name": "Salatlar",
    "ru": "Салаты",
    "image": "/menu/cat-salatlar.jpg",
    "items": [
      {
        "id": "di-largo-salati",
        "name": "“Di Largo” salati",
        "price": 75000,
        "image": "/menu/di-largo-salati.jpg"
      },
      {
        "id": "tay-salati",
        "name": "Tay salati",
        "price": 28000,
        "image": "/menu/tay-salati.jpg"
      },
      {
        "id": "grek-salati",
        "name": "Grek salati",
        "price": 70000,
        "image": "/menu/grek-salati.jpg"
      },
      {
        "id": "lavlagi-zavqi-salati",
        "name": "“Lavlagi zavqi” salati",
        "price": 50000,
        "image": "/menu/lavlagi-zavqi-salati.jpg"
      },
      {
        "id": "rostbif",
        "name": "Rostbif",
        "price": 65000,
        "image": "/menu/rostbif.jpg"
      },
      {
        "id": "sharq-salati",
        "name": "Sharq salati",
        "price": 55000,
        "image": "/menu/sharq-salati.jpg"
      },
      {
        "id": "erkak-injiqligi",
        "name": "Erkak injiqligi",
        "price": 45000,
        "image": "/menu/erkak-injiqligi.jpg"
      },
      {
        "id": "yangi-sabzavotli-salat",
        "name": "Yangi sabzavotli salat",
        "price": 15000,
        "image": "/menu/yangi-sabzavotli-salat.jpg"
      },
      {
        "id": "sezar-salati",
        "name": "Sezar salati",
        "price": 60000,
        "image": "/menu/sezar-salati.jpg"
      },
      {
        "id": "qarsildoq-baqlajonli-salat",
        "name": "Qarsildoq baqlajonli salat",
        "price": 45000,
        "isNew": true,
        "image": "/menu/qarsildoq-baqlajonli-salat.jpg"
      },
      {
        "id": "fransuzcha-salat",
        "name": "Fransuzcha salat",
        "price": 35000,
        "image": "/menu/fransuzcha-salat.jpg"
      },
      {
        "id": "achchiq-chuchuk",
        "name": "Achchiq-chuchuk",
        "price": 16000,
        "image": "/menu/achchiq-chuchuk.jpg"
      },
      {
        "id": "chopon-salati",
        "name": "Cho‘pon salati",
        "price": 20000,
        "image": "/menu/chopon-salati.jpg"
      },
      {
        "id": "baqlajon-burger",
        "name": "Baqlajon burger",
        "price": 35000,
        "image": "/menu/baqlajon-burger.jpg"
      }
    ]
  },
  {
    "id": "shorvalar",
    "name": "Sho‘rvalar",
    "ru": "Супы",
    "image": "/menu/cat-shorvalar.jpg",
    "items": [
      {
        "id": "mastava",
        "name": "Mastava",
        "price": 35000,
        "isNew": true,
        "image": "/menu/mastava.jpg"
      },
      {
        "id": "yasmiq-shorva",
        "name": "Yasmiq sho‘rva",
        "price": 22000,
        "image": "/menu/yasmiq-shorva.jpg"
      },
      {
        "id": "chuchvara",
        "name": "Chuchvara",
        "price": 35000,
        "image": "/menu/chuchvara.jpg"
      },
      {
        "id": "ukraincha-borsh",
        "name": "Ukraincha borsh",
        "price": 30000,
        "image": "/menu/ukraincha-borsh.jpg"
      },
      {
        "id": "pishloqli-shorva",
        "name": "Pishloqli sho‘rva",
        "price": 32000,
        "image": "/menu/pishloqli-shorva.jpg"
      },
      {
        "id": "turkcha-achchiq-yasmiq-shorva",
        "name": "Turkcha achchiq yasmiq sho‘rva",
        "price": 32000,
        "image": "/menu/turkcha-achchiq-yasmiq-shorva.jpg"
      },
      {
        "id": "kuksi",
        "name": "Kuksi",
        "price": 48000,
        "image": "/menu/kuksi.jpg"
      }
    ]
  },
  {
    "id": "asosiy-taomlar",
    "name": "Asosiy taomlar",
    "ru": "Основные блюда",
    "image": "/menu/cat-asosiy-taomlar.jpg",
    "items": [
      {
        "id": "qoy-oyoq-goshti-100-g",
        "name": "Qo‘y oyoq go‘shti, 100 g",
        "price": 36000,
        "image": "/menu/qoy-oyoq-goshti-100-g.jpg"
      },
      {
        "id": "beshbarmoq",
        "name": "Beshbarmoq",
        "price": 85000,
        "image": "/menu/beshbarmoq.jpg"
      },
      {
        "id": "bonfiledan-mini-burgerlar",
        "name": "Bonfiledan mini-burgerlar",
        "price": 135000,
        "image": "/menu/bonfiledan-mini-burgerlar.jpg"
      },
      {
        "id": "dolma",
        "name": "Do‘lma",
        "price": 40000,
        "image": "/menu/dolma.jpg"
      },
      {
        "id": "vaguri",
        "name": "Vaguri",
        "price": 380000,
        "image": "/menu/vaguri.jpg"
      },
      {
        "id": "qurtoba",
        "name": "Qurtoba",
        "price": 71000,
        "image": "/menu/qurtoba.jpg"
      },
      {
        "id": "medalyon-steyk",
        "name": "Medalyon steyk",
        "price": 175000,
        "image": "/menu/medalyon-steyk.jpg"
      },
      {
        "id": "uycha-kartoshka",
        "name": "Uycha kartoshka",
        "price": 75000,
        "image": "/menu/uycha-kartoshka.jpg"
      },
      {
        "id": "izgara-kofte",
        "name": "Izgara kofte",
        "price": 85000,
        "image": "/menu/izgara-kofte.jpg"
      },
      {
        "id": "sabzavotli-jiz",
        "name": "Sabzavotli jiz",
        "price": 85000,
        "image": "/menu/sabzavotli-jiz.jpg"
      },
      {
        "id": "pishloqli-kolbasa",
        "name": "Pishloqli kolbasa",
        "price": 50000,
        "image": "/menu/pishloqli-kolbasa.jpg"
      },
      {
        "id": "kfs",
        "name": "KFS",
        "price": 36000,
        "image": "/menu/kfs.jpg"
      },
      {
        "id": "pasta-alfredo",
        "name": "Pasta Alfredo",
        "price": 75000,
        "image": "/menu/pasta-alfredo.jpg"
      },
      {
        "id": "burger",
        "name": "Burger",
        "price": 75000,
        "image": "/menu/burger.jpg"
      },
      {
        "id": "vaguri-premium",
        "name": "Vaguri premium",
        "price": 490000,
        "image": "/menu/vaguri-premium.jpg"
      },
      {
        "id": "gijduvon-jiz",
        "name": "G‘ijduvon jiz",
        "price": 100000,
        "image": "/menu/gijduvon-jiz.jpg"
      },
      {
        "id": "til-jiz",
        "name": "Til jiz",
        "price": 100000,
        "image": "/menu/til-jiz.jpg"
      },
      {
        "id": "bonfileli-lukum",
        "name": "Bonfileli lukum",
        "price": 135000,
        "image": "/menu/bonfileli-lukum.jpg"
      },
      {
        "id": "qovurilgan-ordak-kokragi",
        "name": "Qovurilgan o‘rdak ko‘kragi",
        "price": 85000,
        "image": "/menu/qovurilgan-ordak-kokragi.jpg"
      },
      {
        "id": "olot-somsa",
        "name": "Olot somsa",
        "price": 8000,
        "image": "/menu/olot-somsa.jpg"
      },
      {
        "id": "sach-qovurma",
        "name": "Sach qovurma",
        "price": 70000,
        "image": "/menu/sach-qovurma.jpg"
      },
      {
        "id": "uycha-gosht",
        "name": "Uycha go‘sht",
        "price": 95000,
        "image": "/menu/uycha-gosht.jpg"
      }
    ]
  },
  {
    "id": "osiyo",
    "name": "Osiyo oshxonasi",
    "ru": "Азиатская кухня",
    "image": "/menu/cat-osiyo.jpg",
    "items": [
      {
        "id": "ramen",
        "name": "Ramen",
        "price": 50000,
        "image": "/menu/ramen.jpg"
      },
      {
        "id": "sokkoro",
        "name": "Sokkoro",
        "price": 60000,
        "image": "/menu/sokkoro.jpg"
      }
    ]
  },
  {
    "id": "pitsa",
    "name": "Pitsa va pide",
    "ru": "Пицца",
    "image": "/menu/cat-pitsa.jpg",
    "items": [
      {
        "id": "tort-fasl-pitsa",
        "name": "“To‘rt fasl” pitsa",
        "price": 110000,
        "image": "/menu/tort-fasl-pitsa.jpg"
      },
      {
        "id": "goshtli-pide",
        "name": "Go‘shtli pide",
        "price": 55000,
        "image": "/menu/goshtli-pide.jpg"
      },
      {
        "id": "tovuqli-pitsa",
        "name": "Tovuqli pitsa",
        "price": 67000,
        "image": "/menu/tovuqli-pitsa.jpg"
      },
      {
        "id": "lahmajun",
        "name": "Lahmajun",
        "price": 35000,
        "image": "/menu/lahmajun.jpg"
      },
      {
        "id": "pishloqli-pide",
        "name": "Pishloqli pide",
        "price": 29000,
        "image": "/menu/pishloqli-pide.jpg"
      },
      {
        "id": "delyuks-pitsa",
        "name": "Delyuks pitsa",
        "price": 130000,
        "image": "/menu/delyuks-pitsa.jpg"
      },
      {
        "id": "goshtli-pitsa",
        "name": "Go‘shtli pitsa",
        "price": 83000,
        "image": "/menu/goshtli-pitsa.jpg"
      },
      {
        "id": "xon-pitsasi",
        "name": "Xon pitsasi",
        "price": 111000,
        "image": "/menu/xon-pitsasi.jpg"
      },
      {
        "id": "pepperoni-pitsa",
        "name": "Pepperoni pitsa",
        "price": 85000,
        "image": "/menu/pepperoni-pitsa.jpg"
      }
    ]
  },
  {
    "id": "steyklar",
    "name": "Steyklar",
    "ru": "Стейки",
    "image": "/menu/cat-steyklar.jpg",
    "items": [
      {
        "id": "bonfile-steyk-250-g",
        "name": "Bonfile steyk (250 g)",
        "price": 145000,
        "image": "/menu/bonfile-steyk-250-g.jpg"
      },
      {
        "id": "ribay-steyk-450-g",
        "name": "Ribay steyk (450 g)",
        "price": 135000,
        "image": "/menu/ribay-steyk-450-g.jpg"
      },
      {
        "id": "tovuq-steyk-250-g",
        "name": "Tovuq steyk (250 g)",
        "price": 55000,
        "image": "/menu/tovuq-steyk-250-g.jpg"
      },
      {
        "id": "perzola-steyk-400-g",
        "name": "Perzola steyk (400 g)",
        "price": 125000,
        "image": "/menu/perzola-steyk-400-g.jpg"
      }
    ]
  },
  {
    "id": "assorti",
    "name": "Taxtada go‘sht assorti",
    "ru": "Мясное ассорти на доске",
    "image": "/menu/cat-assorti.jpg",
    "items": [
      {
        "id": "mangal-assorti-5-xil",
        "name": "Mangal assorti (5 xil)",
        "price": 470000,
        "image": "/menu/mangal-assorti-5-xil.jpg"
      },
      {
        "id": "tort-xil-kishilik-assorti",
        "name": "Milliy assorti, 4 kishilik",
        "price": 495000,
        "image": "/menu/tort-xil-kishilik-assorti.jpg"
      },
      {
        "id": "mangal-assorti-7-xil",
        "name": "Mangal assorti (7 xil)",
        "price": 550000,
        "image": "/menu/mangal-assorti-7-xil.jpg"
      },
      {
        "id": "gosht-assorti-6-kishilik",
        "name": "Go‘sht assorti, 6 kishilik",
        "price": 730000,
        "image": "/menu/gosht-assorti-6-kishilik.jpg"
      },
      {
        "id": "gijduvon-assorti",
        "name": "G‘ijduvon assorti",
        "price": 800000,
        "image": "/menu/gijduvon-assorti.jpg"
      },
      {
        "id": "gosht-assorti-4-kishilik",
        "name": "Go‘sht assorti, 4 kishilik",
        "price": 580000,
        "image": "/menu/gosht-assorti-4-kishilik.jpg"
      }
    ]
  },
  {
    "id": "pirojniylar",
    "name": "Pirojniylar",
    "ru": "Пирожные",
    "image": "/menu/cat-pirojniylar.jpg",
    "items": [
      {
        "id": "san-sebastyan-miks",
        "name": "San Sebastyan miks",
        "price": 55000,
        "image": "/menu/san-sebastyan-miks.jpg"
      },
      {
        "id": "olmali-pirog",
        "name": "Olmali pirog",
        "price": 25000,
        "image": "/menu/olmali-pirog.jpg"
      },
      {
        "id": "chudo-torti",
        "name": "“Chudo” torti",
        "price": 37000,
        "image": "/menu/chudo-torti.jpg"
      },
      {
        "id": "san-sebastyan-shoko",
        "name": "San Sebastyan shoko",
        "price": 45000,
        "image": "/menu/san-sebastyan-shoko.jpg"
      },
      {
        "id": "rafaello",
        "name": "Rafaello",
        "price": 37000,
        "image": "/menu/rafaello.jpg"
      },
      {
        "id": "karamel-pista",
        "name": "Karamel-pista",
        "price": 40000,
        "image": "/menu/karamel-pista.jpg"
      },
      {
        "id": "rezavorli-pirog",
        "name": "Rezavorli pirog",
        "price": 25000,
        "image": "/menu/rezavorli-pirog.jpg"
      },
      {
        "id": "yangi-rezavorli-pirog",
        "name": "Yangi rezavorli pirog",
        "price": 30000,
        "image": "/menu/yangi-rezavorli-pirog.jpg"
      },
      {
        "id": "san-sebastyan-mango",
        "name": "San Sebastyan mango",
        "price": 55000,
        "image": "/menu/san-sebastyan-mango.jpg"
      }
    ]
  },
  {
    "id": "vaflilar",
    "name": "Belgiya vaflilari",
    "ru": "Бельгийские вафли",
    "image": "/menu/cat-vaflilar.jpg",
    "items": [
      {
        "id": "mevali-panchiki",
        "name": "Mevali panchiki",
        "price": 65000,
        "image": "/menu/mevali-panchiki.jpg"
      },
      {
        "id": "bananli-vafli",
        "name": "Bananli vafli",
        "price": 60000,
        "image": "/menu/bananli-vafli.jpg"
      },
      {
        "id": "muzqaymoq",
        "name": "Muzqaymoq",
        "price": 18000,
        "image": "/menu/muzqaymoq.jpg"
      },
      {
        "id": "choko-vafli",
        "name": "Choko vafli",
        "price": 65000,
        "image": "/menu/choko-vafli.jpg"
      },
      {
        "id": "wow-desert",
        "name": "WOW-desert",
        "price": 65000,
        "image": "/menu/wow-desert.jpg"
      },
      {
        "id": "wow-desert-shoko",
        "name": "WOW-desert shoko",
        "price": 70000,
        "image": "/menu/wow-desert-shoko.jpg"
      },
      {
        "id": "kivili-vafli",
        "name": "Kivili vafli",
        "price": 65000,
        "image": "/menu/kivili-vafli.jpg"
      },
      {
        "id": "mevali-fantaziya-muzqaymoq-bilan",
        "name": "Mevali fantaziya (muzqaymoq bilan)",
        "price": 25000,
        "image": "/menu/mevali-fantaziya-muzqaymoq-bilan.jpg"
      },
      {
        "id": "asalli-mevali-fantaziya",
        "name": "Asalli mevali fantaziya",
        "price": 25000,
        "image": "/menu/asalli-mevali-fantaziya.jpg"
      }
    ]
  },
  {
    "id": "dasturxon",
    "name": "Dasturxon uchun",
    "ru": "Для стола",
    "image": "/menu/cat-dasturxon.jpg",
    "items": [
      {
        "id": "meva-assorti",
        "name": "Meva assorti",
        "price": 145000,
        "image": "/menu/meva-assorti.jpg"
      },
      {
        "id": "pista",
        "name": "Pista",
        "price": 50000,
        "image": "/menu/pista.jpg"
      },
      {
        "id": "keshyu",
        "name": "Keshyu",
        "price": 60000,
        "image": "/menu/keshyu.jpg"
      }
    ]
  },
  {
    "id": "sovuq-gazaklar",
    "name": "Sovuq gazaklar",
    "ru": "Холодные закуски",
    "image": "/menu/cat-sovuq-gazaklar.jpg",
    "items": [
      {
        "id": "kokatlar-guldastasi",
        "name": "Ko‘katlar guldastasi",
        "price": 36000,
        "image": "/menu/kokatlar-guldastasi.jpg"
      },
      {
        "id": "gosht-assorti",
        "name": "Go‘sht assorti",
        "price": 160000,
        "image": "/menu/gosht-assorti.jpg"
      },
      {
        "id": "pishloq-assorti",
        "name": "Pishloq assorti",
        "price": 235000,
        "image": "/menu/pishloq-assorti.jpg"
      },
      {
        "id": "kartoshkali-seld",
        "name": "Kartoshkali seld",
        "price": 49000,
        "image": "/menu/kartoshkali-seld.jpg"
      }
    ]
  }
]
