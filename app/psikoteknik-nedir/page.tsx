import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Info, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "Randevu almak zorunda mıyım?",
    answer:
      "Merkezimiz randevu sistemi ile çalışmaktadır. Aynı gün içinde yer bulabilmeniz için mümkün olduğunca erken randevu almanızı öneririz.",
  },
  {
    question: "Hangi belgeleri getirmem gerekiyor?",
    answer:
      "Kimlik kartınız ve ehliyetiniz (varsa) yanınızda olması yeterlidir.",
  },
  {
    question: "Sonuçlar ne zaman hazır olur?",
    answer:
      "Testler tamamlandıktan sonra psikolog değerlendirmesiyle birlikte raporunuz aynı gün içerisinde hazırlanır.",
  },
  {
    question: "Gözlük kullanıyorsam test geçerli midir?",
    answer:
      "Düzenli kullandığınız gözlük veya lenslerle testlere girebilirsiniz. Göz sağlığınız ile ilgili özel bir durum varsa, lütfen randevu sırasında belirtin.",
  },
  {
    question: "Değerlendirme ücreti ne kadardır?",
    answer:
      "Ücretleriniz; hizmet türü, mevzuat ve dönemsel güncellemelere göre değişebilir. En güncel bilgi için telefonla ya da form üzerinden bize ulaşabilirsiniz.",
  },
  {
    question: "Online değerlendirme yapılıyor mu?",
    answer:
      "Psikoteknik değerlendirme yönetmelik gereği merkezde, gözetimli ortamda yapılmaktadır. Online değerlendirme sunmuyoruz.",
  },
  {
    question: "Raporumu dijital olarak alabilir miyim?",
    answer:
      "Raporunuz basılı olarak teslim edilir; talep etmeniz hâlinde dijital kopyasını da güvenli şekilde paylaşabiliyoruz.",
  },
];

export const metadata: Metadata = {
  title: "Psikoteknik Değerlendirme Nedir?",
  description:
    "Psikoteknik değerlendirme sürecinin ne olduğunu, kimler için zorunlu olduğunu ve hangi testlerin uygulandığını Eren Psikoteknik Muğla ile keşfedin.",
  alternates: {
    canonical: "/psikoteknik-nedir",
  },
};

export default function PsikoteknikNedirPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="Anasayfa / Psikoteknik Nedir?"
        title="Psikoteknik Değerlendirme Nedir?"
        lead="Bireysel beceri ve yeterliliklerin, dikkat ve reaksiyon seviyelerinin bilimsel testler ile ölçüldüğü resmi değerlendirme sürecidir."
      />

      <section className="psiko-main">
        <div className="container psiko-main__grid">
          <aside className="psiko-main__sidebar">
            <h5>Hızlı Özet</h5>
            <ul className="psiko-main__summary-list">
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Bakanlık zorunlu değerlendirmesi</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Yaklaşık 1 saat süren süreç</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Psikolog eşliğinde uygulanır</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Simülatör ve bilgisayar testleri</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Aynı gün sonuç imkânı</span>
              </li>
            </ul>
            <Link href="/iletisim" className="btn btn-primary psiko-main__cta">
              Randevu Al
            </Link>
          </aside>

          <article className="psiko-main__content">
            <p className="text-body-lg">
              Psikoteknik değerlendirme; sürücülerin ve belirli meslek
              gruplarının dikkat, algı, reaksiyon, muhakeme ve psikomotor
              becerilerinin bilimsel yöntemlerle ölçülmesini amaçlayan resmi bir
              süreçtir. Eren Psikoteknik olarak bu süreci, mevzuata tam uyumlu
              test sistemleri ve uzman psikolog gözetiminde yürütüyoruz.
            </p>

            <h2>Kimler İçin Zorunludur?</h2>
            <p>
              Psikoteknik değerlendirme, Karayolları Trafik Yönetmeliği ve ilgili
              Sağlık Bakanlığı düzenlemeleri kapsamında belirli sürücü ve çalışan
              grupları için zorunludur. Özetle:
            </p>
            <ol className="psiko-main__list">
              <li>C, D, E sınıfı sürücü belgesi sahipleri ve adayları</li>
              <li>Tehlikeli madde ve yük taşıyan sürücüler</li>
              <li>Toplu taşıma (otobüs, minibüs vb.) sürücüleri</li>
              <li>
                İş yeri güvenliği gereği düzenli değerlendirme talep edilen çalışanlar
              </li>
            </ol>

            <div className="psiko-main__callout">
              <div className="psiko-main__callout-icon">
                <Info size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="psiko-main__callout-title">
                  Yasal Dayanak Hakkında
                </p>
                <p className="text-body-sm">
                  Psikoteknik değerlendirme; Karayolları Trafik Kanunu ve ilgili
                  yönetmelikler ile T.C. Sağlık Bakanlığı düzenlemeleri çerçevesinde
                  yürütülür. Uygulanan test bataryaları, Bakanlık tarafından
                  onaylanmış sistemler üzerinden gerçekleştirilir.
                </p>
              </div>
            </div>

            <h2>Hangi Testler Uygulanır?</h2>
            <p>
              Değerlendirme; bilgisayar tabanlı testler ve simülatör uygulamaları ile
              dikkat, reaksiyon, el-göz koordinasyonu gibi birçok beceriyi ölçer.
            </p>

            <div className="psiko-main__tests">
              <div className="psiko-main__test-card">
                <h6>Görsel-Motor Koordinasyon</h6>
                <p className="text-body-sm">
                  El-göz koordinasyonu ve ince motor becerilerinizi ölçen dinamik
                  testler.
                </p>
              </div>
              <div className="psiko-main__test-card">
                <h6>Dikkat ve Konsantrasyon</h6>
                <p className="text-body-sm">
                  Uzun süreli ve bölünmüş dikkat performansınızı değerlendiren
                  standartlaştırılmış ölçümler.
                </p>
              </div>
              <div className="psiko-main__test-card">
                <h6>Simülatör Sürüş Testi</h6>
                <p className="text-body-sm">
                  Gerçek yol koşullarına benzer senaryolarda sürüş davranışlarınızı
                  gözlemleyen simülatör uygulamaları.
                </p>
              </div>
            </div>

            <h2>Değerlendirme Ne Kadar Sürer?</h2>
            <p>
              Kayıt, testler ve psikolog değerlendirmesi dâhil olmak üzere tüm süreç
              ortalama 1 saat sürer. Raporunuz, ek bir durum olmadığı sürece aynı gün
              içerisinde hazırlanır.
            </p>
          </article>
        </div>
      </section>

      <section
        id="sik-sorulan-sorular"
        className="faq-section"
        aria-labelledby="sik-sorulan-sorular-baslik"
      >
        <div className="container faq-section__inner">
          <div className="home-section-heading home-section-heading--center">
            <h2 id="sik-sorulan-sorular-baslik">Sık Sorulan Sorular</h2>
            <p className="text-body home-section-heading__lead">
              Psikoteknik değerlendirme süreci hakkında en sık merak edilen soruların
              cevaplarını burada bulabilirsiniz.
            </p>
          </div>

          <div className="faq-accordion" role="list">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={item.question}
                className="faq-accordion__item"
                open={index === 0}
              >
                <summary className="faq-accordion__summary">
                  <span>{item.question}</span>
                  <span
                    className="accordion__icon"
                    aria-hidden="true"
                  >
                    ˅
                  </span>
                </summary>
                <div className="accordion__content faq-accordion__content open">
                  <p className="text-body">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="related-links">
        <div className="container related-links__inner">
          <article className="card related-links__card">
            <h5>Hakkımızda</h5>
            <p className="text-body-sm">
              Eren Psikoteknik olarak kim olduğumuzu, misyonumuzu ve değerlerimizi
              daha yakından tanıyın.
            </p>
            <Link href="/hakkimizda" className="related-links__cta">
              Sayfaya Git →
            </Link>
          </article>
          <article className="card related-links__card">
            <h5>İletişim</h5>
            <p className="text-body-sm">
              Randevu almak veya süreç hakkında detaylı bilgi almak için bizimle
              hemen iletişime geçin.
            </p>
            <Link href="/iletisim" className="related-links__cta">
              Sayfaya Git →
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}

