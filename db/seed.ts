import "dotenv/config";
import { db } from "./index";
import { categories, articles } from "./schema";

const CATEGORIES = [
  { slug: "milli-komanda", name: "Milli Komanda", color: "#145C34" },
  { slug: "transfer", name: "Transfer Bazarı", color: "#C9821A" },
  { slug: "avropa-liqalari", name: "Avropa Liqaları", color: "#1F3A5F" },
  { slug: "yerli-liqa", name: "Yerli Liqa", color: "#2F7D5C" },
  { slug: "dunya-kubok", name: "Dünya Kuboku", color: "#B5322F" },
  { slug: "analiz", name: "Analiz və Rəy", color: "#52514A" },
];

const ARTICLES = [
  {
    title: "Milli komanda seçmə mərhələsində qonaqları 3:1 məğlub etdi",
    excerpt: "Baş məşqçinin təcrübəli heyəti meydana çıxardığı qarşılaşmada komandamız inamlı qələbə qazandı.",
    content:
      "Seçmə mərhələsinin növbəti turunda meydana çıxan milli komandamız qonaqları 3:1 hesabı ilə məğlub edib.\n\nQarşılaşmanın ilk yarısında hesabı açan komandamız fasilədən sonra da təşəbbüsü əldən vermədi.\n\nBaş məşqçi oyundan sonrakı mətbuat konfransında komandanın nümayiş etdirdiyi mübarizədən razı qaldığını bildirib.",
    categorySlug: "milli-komanda",
    author: "Rəşad Hüseynov",
    views: 5310,
    tags: ["milli komanda", "seçmə mərhələsi", "qələbə"],
  },
  {
    title: "Aparıcı hücumçumuz Avropanın nəhəng klubunun radarında",
    excerpt: "Son həftələrdə göstərdiyi performans hücumçumuzu bir neçə böyük klubun transfer siyahısına saldı.",
    content:
      "Etibarlı mənbələrin məlumatına görə, ölkəmizin aparıcı hücumçusu Avropanın güclü liqalarından birində çıxış edən klubun diqqətini çəkib.\n\nKlub rəsmiləri qışda konkret təklif etməyi planlaşdırdıqlarını bildirir.\n\nOyunçunun agenti isə hələlik heç bir rəsmi danışıq aparılmadığını açıqlayıb.",
    categorySlug: "transfer",
    author: "Elvin Məmmədov",
    views: 4870,
    tags: ["transfer", "hücumçu", "Avropa"],
  },
  {
    title: "Çempionlar Liqasında qrup mərhələsinin son həftəsi yekunlaşdı",
    excerpt: "Son turda baş verən sürprizlər pley-off cütlüklərinin siyahısını dəyişdi.",
    content:
      "Çempionlar Liqasının qrup mərhələsi son həftə oyunları ilə başa çatıb.\n\nBir neçə qrupda son dəqiqələrdə baş verən qollar pley-off mərhələsinə vəsiqə qazanan komandaları müəyyənləşdirib.\n\nPley-off püşkatması yaxın günlərdə keçiriləcək.",
    categorySlug: "avropa-liqalari",
    author: "Kamran Səfərov",
    views: 3980,
    tags: ["Çempionlar Liqası", "qrup mərhələsi"],
  },
  {
    title: "Yerli premyer liqada lider komanda öz meydanında yenilməz qaldı",
    excerpt: "Cari mövsümün ən mübahisəli qarşılaşmalarından birində lider komanda xalını qorudu.",
    content:
      "Yerli premyer liqanın növbəti turunda lider komanda öz meydanında güclü rəqibi ilə heç-heçə edib.\n\nQarşılaşma boyu hər iki komanda qapı önündə real fürsətlər yaradıb.\n\nBu nəticədən sonra liderlik mövqeyi dəyişməz qalıb.",
    categorySlug: "yerli-liqa",
    author: "Nərmin Əliyeva",
    views: 2760,
    tags: ["premyer liqa", "lider", "heç-heçə"],
  },
  {
    title: "Dünya Kuboku püşkatmasında qruplar müəyyənləşdi",
    excerpt: "Bakı vaxtı ilə axşam saatlarında keçirilən mərasimdə qrup mərhələsinin cütlükləri açıqlandı.",
    content:
      "Dünya Kubokunun qrup mərhələsi püşkatması keçirilib.\n\nFavorit sayılan komandalar fərqli qruplara düşərək turnirin ilk mərhələsində bir-biri ilə üz-üzə gəlməyəcək.\n\nTurnirin açılış matçının tarixi də mərasim zamanı rəsmən elan olunub.",
    categorySlug: "dunya-kubok",
    author: "Kamran Səfərov",
    views: 6120,
    tags: ["Dünya Kuboku", "püşkatma", "qruplar"],
  },
  {
    title: "Təhlil: Milli komandanın 3-5-2 sxeminə keçidi nəyi dəyişdi?",
    excerpt: "Son üç qarşılaşmada tətbiq olunan taktiki dəyişikliyin komandaya təsirini araşdırırıq.",
    content:
      "Baş məşqçinin son üç oyunda tətbiq etdiyi 3-5-2 sxemi komandanın oyun tərzinə nəzərəçarpacaq təsir göstərib.\n\nMüdafiə xəttinin sabitliyi artsa da, hücumda yaradılan fürsətlərin sayında azalma müşahidə olunur.\n\nEkspertlər bu sxemin uzunmüddətli perspektivdə davam etdirilib-etdirilməyəcəyini müzakirə edir.",
    categorySlug: "analiz",
    author: "Aygün Rzayeva",
    views: 1980,
    tags: ["taktika", "analiz", "milli komanda"],
  },
  {
    title: "Gənc yarımmüdafiəçimiz üçün üç klub yarışır",
    excerpt: "Yerli liqada göstərdiyi performansla diqqət çəkən gənc futbolçu üçün transfer müharibəsi başlayıb.",
    content:
      "Cari mövsümdə yerli liqada parlaq oyunlar nümayiş etdirən gənc yarımmüdafiəçimiz üçün üç klubun maraqlandığı bildirilir.\n\nOyunçunun menecmenti yaxın həftələrdə görüşlərin keçiriləcəyini təsdiqləyib.\n\nKlubun rəsmiləri isə hələlik mövqe bildirməkdən çəkinir.",
    categorySlug: "transfer",
    author: "Elvin Məmmədov",
    views: 2340,
    tags: ["transfer", "gənc futbolçu"],
  },
  {
    title: "Avropa liqasında yarımfinal cütlükləri bəlli oldu",
    excerpt: "Çeyrək final mərhələsinin yekunlarına əsasən yarımfinala yüksələn dörd komanda müəyyənləşdi.",
    content:
      "Avropa liqasının çeyrək final mərhələsi başa çatıb və yarımfinala yüksələn dörd komanda bəlli olub.\n\nCütlüklər arasında ötən illərin finalçıları da yer alır.\n\nYarımfinal qarşılaşmaları gələn ay keçiriləcək.",
    categorySlug: "avropa-liqalari",
    author: "Nərmin Əliyeva",
    views: 3150,
    tags: ["Avropa liqası", "yarımfinal"],
  },
  {
    title: "Yerli liqada həftənin ən yaxşı on bir nəfəri açıqlandı",
    excerpt: "Ekspertlər panelinin seçimində keçən həftənin ən effektiv futbolçuları yer alıb.",
    content:
      "Yerli premyer liqada keçən həftənin yekunlarına əsasən ekspertlər panelinin seçdiyi ideal on bir nəfər açıqlanıb.\n\nSiyahıda iki komandadan üçər futbolçu yer alıb.\n\nHəftənin ən yaxşı futbolçusu titulunu isə qapıçı qazanıb.",
    categorySlug: "yerli-liqa",
    author: "Aygün Rzayeva",
    views: 1670,
    tags: ["premyer liqa", "həftənin on birliyi"],
  },
];

async function seed() {
  console.log("Köhnə məlumatlar təmizlənir...");
  await db.delete(articles);
  await db.delete(categories);

  console.log("Futbol kateqoriyaları əlavə olunur...");
  for (const c of CATEGORIES) {
    await db.insert(categories).values(c).onConflictDoNothing();
  }

  console.log("Futbol xəbərləri əlavə olunur...");
  for (const a of ARTICLES) {
    await db.insert(articles).values(a);
  }

  console.log("Seed tamamlandı ✅ — sayt indi tam futbol formatındadır.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed xətası:", err);
  process.exit(1);
});
