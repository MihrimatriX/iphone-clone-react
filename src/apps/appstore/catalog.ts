/** Fictional demo catalog for App Store (no personal or external portfolio links). */
import type { NonEmpty } from "../../lib/util";
import type { IconName } from "../../ui/icons";

export type StoreApp = {
  id: string;
  name: string;
  tagline: string;
  category: string;
  developer: string;
  description: string;
  features: string[];
  tags: string[];
  version: string;
  icon: IconName;
  /** Icon and hero background. */
  accent: string;
};

export const storeApps: NonEmpty<StoreApp> = [
  {
    id: "odak-saati",
    name: "Odak",
    tagline: "Pomodoro ve derin çalışma zamanlayıcısı",
    category: "Üretkenlik",
    developer: "Atölye 24",
    description:
      "Kısa çalışma blokları, esnek mola aralıkları ve sade günlük özetlerle dikkatinizi toparlamanıza yardımcı olan minimalist zamanlayıcı.",
    features: [
      "Özelleştirilebilir çalışma ve mola süreleri",
      "Haftalık odak süresi grafikleri",
      "Rahatsız etme modu ile otomatik uyum",
      "Çevrimdışı çalışma ve düşük pil tüketimi",
    ],
    tags: ["Zamanlayıcı", "Odak", "İstatistik"],
    version: "2.4",
    icon: "timer",
    accent: "linear-gradient(135deg, #7b5cff, #3a1fa8)",
  },
  {
    id: "renk-paleti",
    name: "Palet",
    tagline: "Renk uyumu ve kontrast oluşturucu",
    category: "Grafik ve Tasarım",
    developer: "Prizma Ekibi",
    description:
      "Tek dokunuşla uyumlu renk paletleri üretin, metin kontrast oranlarını denetleyin ve sevdiğiniz kombinasyonları koleksiyonlarda saklayın.",
    features: [
      "Tamamlayıcı ve analog renk şemaları",
      "Anlık erişilebilirlik kontrast denetimi",
      "HEX, RGB ve HSL değerlerini tek tıkla kopyalama",
      "Açık ve koyu tema önizlemesi",
    ],
    tags: ["Renk", "Kontrast", "Tasarım"],
    version: "1.9",
    icon: "palette",
    accent: "linear-gradient(135deg, #ffb35c, #e2456b)",
  },
  {
    id: "okuma-gunlugu",
    name: "Okuma Günlüğü",
    tagline: "Kitap listesi ve alıntı defteri",
    category: "Kitaplar",
    developer: "Sayfa Stüdyo",
    description:
      "Okuduğunuz kitapları, sayfa ilerlemenizi ve sevdiğiniz alıntıları düzenli bir rafta toplayın; kendinize yıllık okuma hedefleri koyun.",
    features: [
      "Okunacak, okunuyor ve bitenler rafları",
      "Sayfa numarasıyla hızlı alıntı kaydetme",
      "Günlük okuma hatırlatıcıları",
      "Etiketlerle kolay arama ve filtreleme",
    ],
    tags: ["Kitaplar", "Alıntılar", "Hedefler"],
    version: "3.1",
    icon: "book",
    accent: "linear-gradient(135deg, #f7b733, #fc4a1a)",
  },
  {
    id: "adim-rota",
    name: "Adım & Rota",
    tagline: "Şehir içi yürüyüş rotaları ve takip",
    category: "Sağlık ve Fitness",
    developer: "Rota Lab",
    description:
      "Sahil şeritlerinden parklara kadar keyifli yürüyüş rotalarını keşfedin, mesafe ve tempo bilgilerinizi sade bir arayüzle izleyin.",
    features: [
      "Zorluk derecesine göre seçilmiş parkurlar",
      "Mesafe, süre ve ortalama tempo özeti",
      "Favori rotaları çevrimdışı kaydetme",
      "Haftalık yürüyüş hedefleri",
    ],
    tags: ["Yürüyüş", "Rota", "Çevrimdışı"],
    version: "2.0",
    icon: "compass",
    accent: "linear-gradient(135deg, #56d8a0, #0f8a4a)",
  },
  {
    id: "piksel-arena",
    name: "Piksel Arena",
    tagline: "Hızlı retro bulmaca ve refleks oyunu",
    category: "Oyunlar",
    developer: "Martı Dijital",
    description:
      "Kısa molalar için tasarlanmış, ritmik ses efektleri ve giderek hızlanan bölümleriyle klasik arcade hissini yaşatan tek kişilik bulmaca oyunu.",
    features: [
      "60'tan fazla el yapımı bölüm",
      "Günlük rekor ve seri modu",
      "İnternet bağlantısı gerektirmeden oynama",
      "Dokunsal geri bildirim desteği",
    ],
    tags: ["Bulmaca", "Arcade", "Çevrimdışı"],
    version: "1.6",
    icon: "gamepad",
    accent: "linear-gradient(135deg, #38bdf8, #0b3a8a 70%, #020617)",
  },
  {
    id: "akustik",
    name: "Akustik",
    tagline: "Ortam sesleri ve hızlı sesli notlar",
    category: "Müzik ve Ses",
    developer: "Dalga Ses",
    description:
      "Yağmur, kahve dükkanı ve gece rüzgarı gibi katmanlı ortam sesleriyle rahatlayın; aklınıza gelen fikirleri tek dokunuşla kaydedin.",
    features: [
      "Karıştırılabilir ortam sesi katmanları",
      "Uyku zamanlayıcısı ile kademeli kapanma",
      "Kategorili sesli not arşivi",
      "Arka planda kesintisiz çalma",
    ],
    tags: ["Ortam Sesi", "Kayıt", "Odak"],
    version: "1.3",
    icon: "mic",
    accent: "linear-gradient(135deg, #8fb8ff, #5b3fd1)",
  },
];

export const storeAppById = (id: string | null) => storeApps.find(app => app.id === id);
