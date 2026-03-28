import type { Metadata } from "next";
import Image from "next/image";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { ShieldCheck, Zap, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Muğla Eren Psikoteknik'in kuruluş hikâyesini, misyonunu, uzman ekibini ve yasal akreditasyonlarını yakından tanıyın.",
  alternates: {
    canonical: "/hakkimizda",
  },
};

export default function HakkimizdaPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="Anasayfa / Hakkımızda"
        title="Hakkımızda"
        lead="2020'den bu yana Muğla'da sürücü ve çalışanların psikoteknik değerlendirmelerini güvenle yürüten, Sağlık Bakanlığı onaylı bir merkezin parçasıyız."
      />

      <section className="about-story">
        <div className="container about-story__grid">
          <div className="about-story__image">
            <div className="about-story__image-placeholder">
              <Image
                src="/images/fotoLast.webp"
                alt="Muğla Eren Psikoteknik değerlendirme ortamı"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="about-story__image-photo"
                priority={false}
              />
              <span className="text-caption about-story__image-caption">
                Muğla Eren Psikoteknik Değerlendirme Odası
              </span>
            </div>
          </div>
          <div className="about-story__content">
            <p className="text-overline about-story__overline">Hikayemiz</p>
            <h2>Güvenilir Değerlendirme, Uzman Kadro</h2>
            <p className="text-body">
              Eren Psikoteknik, 2020 yılından bu yana Muğla ve çevre illerdeki
              sürücülerin ve iş yerlerinin psikoteknik değerlendirme
              ihtiyaçlarına cevap vermektedir. Amacımız; başvurucuların
              güvenliğini ve haklarını gözeterek, yasal gereklilikleri net ve
              anlaşılır bir şekilde yerine getirmelerini sağlamaktır.
            </p>
            <p className="text-body">
              Tüm süreçlerimizi; insan onuruna saygı, şeffaflık, gizlilik ve
              bilimsel etik ilkeleri temelinde yürütüyor, başvurucularımızın
              merkezimizden ayrılırken süreci net ve anlaşılır bir biçimde
              tamamlamış olmalarını hedefliyoruz.
            </p>

            <div className="about-story__stats">
              <div>
                <p className="about-story__stat-value">2000+</p>
                <p className="text-caption about-story__stat-label">
                  Tamamlanan Değerlendirme
                </p>
              </div>
              <div>
                <p className="about-story__stat-value">8+</p>
                <p className="text-caption about-story__stat-label">
                  Yıllık Deneyim
                </p>
              </div>
            </div>

            <div className="about-story__tags">
              <span className="chip">Güvenilirlik</span>
              <span className="chip">Şeffaflık</span>
              <span className="chip">Profesyonellik</span>
              <span className="chip">Hızlı Sonuç</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-accreditations">
        <div className="container">
          <div className="home-section-heading home-section-heading--center">
            <p className="text-overline home-section-heading__overline">
              Akreditasyonlar
            </p>
            <h2>Yasal Uygunluk ve Sertifikasyonlar</h2>
            <p className="text-body home-section-heading__lead">
              Tüm psikoteknik değerlendirmelerimiz, ilgili mevzuat ve Sağlık
              Bakanlığı denetimi altında yürütülür.
            </p>
          </div>

          <div className="about-accreditations__grid">
            <article className="card about-accreditations__card">
              <div className="about-accreditations__icon">
                <ShieldCheck size={32} aria-hidden="true" />
              </div>
              <h6>T.C. Sağlık Bakanlığı Onayı</h6>
              <p className="text-body-sm">
                Merkezimiz; Sağlık Bakanlığı tarafından lisanslanmış ve düzenli
                olarak denetlenmektedir.
              </p>
            </article>

            <article className="card about-accreditations__card">
              <div className="about-accreditations__icon">
                <ShieldCheck size={32} aria-hidden="true" />
              </div>
              <h6>Karayolları Trafik Yönetmeliği Uyumu</h6>
              <p className="text-body-sm">
                Uygulanan test bataryaları ve raporlama süreçleri, güncel
                yönetmeliklere tam uyumlu şekilde yürütülür.
              </p>
            </article>

            <article className="card about-accreditations__card">
              <div className="about-accreditations__icon">
                <ShieldCheck size={32} aria-hidden="true" />
              </div>
              <h6>Kalite ve Veri Güvenliği</h6>
              <p className="text-body-sm">
                Başvurucu bilgilerinin güvenliği ve gizliliği, KVKK ve ilgili
                veri güvenliği standartlarına uygun şekilde korunur.
              </p>
            </article>

            <article className="card about-accreditations__card">
              <div className="about-accreditations__icon">
                <ShieldCheck size={32} aria-hidden="true" />
              </div>
              <h6>Uzman Onaylı Test Sistemleri</h6>
              <p className="text-body-sm">
                Tüm bilgisayar ve simülatör tabanlı testler, alanında uzman
                ekiplerce onaylanmış standart sistemler üzerinden gerçekleştirilir.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="home-section-heading home-section-heading--center">
            <p className="text-overline home-section-heading__overline">
              Değerlerimiz
            </p>
            <h2>Neden Eren Psikoteknik?</h2>
          </div>

          <div className="about-values__grid">
            <article className="about-values__card">
              <div className="about-values__icon">
                <Zap size={32} aria-hidden="true" />
              </div>
              <h4>Aynı Gün Sonuç</h4>
              <p className="text-body-sm">
                Randevunuzu planladığınız gün içinde testlerinizi tamamlayıp
                raporunuzu almanız için süreçleri verimli şekilde
                organize ediyoruz.
              </p>
            </article>

            <article className="about-values__card">
              <div className="about-values__icon">
                <ShieldCheck size={32} aria-hidden="true" />
              </div>
              <h4>Bakanlık Onaylı Süreçler</h4>
              <p className="text-body-sm">
                Tüm değerlendirmeler; Sağlık Bakanlığı onaylı sistemler ve
                pilot şemalar üzerinden, şeffaf ve izlenebilir şekilde
                yürütülür.
              </p>
            </article>

            <article className="about-values__card">
              <div className="about-values__icon">
                <GraduationCap size={32} aria-hidden="true" />
              </div>
              <h4>Uzman Psikologlar</h4>
              <p className="text-body-sm">
                Sürecin her aşamasında alanında yetkin psikologlar yer alır;
                sorularınızı yanıtlar, süreci anlaşılır bir dille açıklar.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

