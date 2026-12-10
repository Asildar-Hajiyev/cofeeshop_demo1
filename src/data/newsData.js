export const NEWS_TAGS = [
  { id: "all", labels: { AZE: "Hamısı", ENG: "All", РУС: "Все" } },
  {
    id: "season",
    labels: { AZE: "Yeni mövsüm", ENG: "New Season", РУС: "Новый сезон" },
  },
  {
    id: "dessert",
    labels: { AZE: "Şirniyyat", ENG: "Pastry", РУС: "Выпечка" },
  },
  { id: "event", labels: { AZE: "Tədbir", ENG: "Event", РУС: "Событие" } },
];

export const NEWS_ITEMS = [
  {
    id: 1,
    tagId: "season",
    image: "/images/caramel-macchiato.jpg",
    translations: {
      AZE: {
        date: "10 Dekabr 2026",
        tag: "Yeni mövsüm",
        title: "Qış menyumuza yeni karamelli içkilər əlavə olundu",
        summary:
          "Soyuq havalara özəl hazırlanmış isti karamel və darçınlı qəhvə çeşidlərimiz artıq menyumuzdadır.",
        content:
          "Qış mövsümü üçün baristalarımız tərəfindən xüsusi balanslaşdırılmış karamelli və vanilli reseptlər hazırlanıb. Hər fincanda təzə qovrulmuş Arabica dənələri və təbii süd köpüyündən istifadə olunur.",
      },
      ENG: {
        date: "Dec 10, 2026",
        tag: "New Season",
        title: "New caramel drinks added to our winter menu",
        summary:
          "Warm caramel and cinnamon coffee specials crafted for cold days are now available.",
        content:
          "Our baristas crafted balanced caramel and vanilla recipes for the winter season, made with freshly roasted 100% Arabica beans and silky natural milk foam.",
      },
      РУС: {
        date: "10 Декабря 2026",
        tag: "Новый сезон",
        title: "В зимнее меню добавлены новые карамельные напитки",
        summary:
          "Тёплые кофейные напитки с карамелью и корицей для холодной погоды уже в нашем меню.",
        content:
          "К зимнему сезону наши бариста подготовили фирменные рецепты с карамелью и ванилью на основе свежеобжаренной Арабики и нежной молочной пенки.",
      },
    },
  },
  {
    id: 2,
    tagId: "dessert",
    image: "/images/cheesecake.jpg",
    translations: {
      AZE: {
        date: "04 Dekabr 2026",
        tag: "Şirniyyat",
        title: "Hər səhər təzə bişirilən San Sebastian və kruassanlar",
        summary:
          "Qəhvənizin yanında gündəlik təzə hazırlanan şirniyyatlarımızla səhərinizi daha dadlı başlayın.",
        content:
          "Mətbəximizdə hər səhər saat 07:30-dan etibarən kərə yağlı kruassanlar və karamelizə olunmuş San Sebastian cheesecake-lər hazırlanır. İsti espresso və ya cappuccino ilə ideal uyğunluq yaradır.",
      },
      ENG: {
        date: "Dec 4, 2026",
        tag: "Pastry",
        title: "Freshly baked San Sebastian and croissants every morning",
        summary:
          "Start your morning right with daily fresh pastries paired with your favorite coffee.",
        content:
          "From 07:30 every morning, our kitchen bakes golden butter croissants and caramelized San Sebastian cheesecakes — a perfect match for espresso or cappuccino.",
      },
      РУС: {
        date: "04 Декабря 2026",
        tag: "Выпечка",
        title: "Свежий Сан-Себастьян и круассаны каждое утро",
        summary:
          "Начните утро вкуснее с нашей свежей выпечкой к любимому кофе.",
        content:
          "Каждое утро с 07:30 на нашей кухне выпекаются хрустящие круассаны на сливочном масле и нежный чизкейк Сан-Себастьян — идеальная пара к эспрессо или капучино.",
      },
    },
  },
  {
    id: 3,
    tagId: "event",
    image: "/images/espresso.jpg",
    translations: {
      AZE: {
        date: "26 Noyabr 2026",
        tag: "Tədbir",
        title: "Həftəsonu akustik musiqi və dequstasiya axşamı",
        summary:
          "Şənbə günü saat 19:00-dan etibarən xüsusi qovrulmuş dənələrdən hazırlanan qəhvə dequstasiyasına dəvətlisiniz.",
        content:
          "Hər şənbə axşamı Coffee House-da fərqli ölkələrdən gətirilmiş dənələrin dəmləmə üsullarını sınaqdan keçirə, sakit akustik musiqi fonunda xoş vaxt keçirə bilərsiniz.",
      },
      ENG: {
        date: "Nov 26, 2026",
        tag: "Event",
        title: "Weekend acoustic music and coffee tasting evening",
        summary:
          "Join us this Saturday at 19:00 for a tasting of specialty single-origin roasts.",
        content:
          "Every Saturday evening at Coffee House, explore brewing methods for beans from different origins while enjoying live acoustic music.",
      },
      РУС: {
        date: "26 Ноября 2026",
        tag: "Событие",
        title: "Вечер акустической музыки и дегустации кофе",
        summary:
          "Приглашаем вас в субботу с 19:00 на дегустацию кофе специальной обжарки.",
        content:
          "Каждую субботу вечером в Coffee House вы можете попробовать разные способы заваривания зёрен из разных регионов под спокойную акустическую музыку.",
      },
    },
  },
  {
    id: 4,
    tagId: "season",
    image: "/images/matcha-latte.jpg",
    translations: {
      AZE: {
        date: "18 Noyabr 2026",
        tag: "Yeni mövsüm",
        title: "Seremonial Yapon Matcha artıq daimi menyuda",
        summary:
          "Qəhvəyə alternativ axtaranlar üçün təbii Yapon yaşıl çayı əsasında hazırlanan Matcha Latte.",
        content:
          "Yüksək keyfiyyətli seremonial matcha tozu ilə hazırlanan içkimiz həm klassik südlə, həm də yulaf südü seçimi ilə təqdim olunur.",
      },
      ENG: {
        date: "Nov 18, 2026",
        tag: "New Season",
        title: "Ceremonial Japanese Matcha is now on our permanent menu",
        summary:
          "A vibrant Japanese green tea Matcha Latte for guests looking for a coffee alternative.",
        content:
          "Prepared with ceremonial-grade matcha powder, served with either classic dairy or oat milk.",
      },
      РУС: {
        date: "18 Ноября 2026",
        tag: "Новый сезон",
        title: "Церемониальный японский Матча теперь в постоянном меню",
        summary:
          "Матча Латте на основе натурального японского зелёного чая для тех, кто ищет альтернативу кофе.",
        content:
          "Напиток готовится из отборного церемониального порошка матча с классическим или овсяным молоком.",
      },
    },
  },
];
