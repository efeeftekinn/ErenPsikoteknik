import { Car, BriefcaseBusiness, Monitor } from "lucide-react";
import Link from "next/link";

export function HomeServices() {
  const services = [
    {
      icon: <Car size={40} aria-hidden="true" />,
      title: "Sürücü Belgesi Psikoteknik Değerlendirmesi",
      description:
        "C, D, E sınıfı ehliyet almak veya yenilemek için gerekli psikoteknik değerlendirmeleri, mevzuata uygun şekilde gerçekleştiriyoruz.",
      href: "/psikoteknik-nedir",
    },
    {
      icon: <BriefcaseBusiness size={40} aria-hidden="true" />,
      title: "İş Yeri Uygunluk Değerlendirmesi",
      description:
        "Belirli meslek gruplarında çalışanların dikkat, reaksiyon ve psikolojik yeterliliklerini objektif testlerle ölçüyoruz.",
      href: "/psikoteknik-nedir",
    },
    {
      icon: <Monitor size={40} aria-hidden="true" />,
      title: "Simülatör Tabanlı Test Süreci",
      description:
        "Gerçek sürüş senaryolarını modelleyen Sağlık Bakanlığı onaylı simülatörlerle güvenli ve kontrollü değerlendirmeler yapıyoruz.",
      href: "/psikoteknik-nedir",
    },
  ];

  return (
    <section className="home-services">
      <div className="container">
        <div className="home-section-heading home-section-heading--center">
          <p className="text-overline home-section-heading__overline">
            Hizmetlerimiz
          </p>
          <h2>Sunduğumuz Psikoteknik Hizmetler</h2>
          <p className="text-body home-section-heading__lead">
            Muğla&apos;da sürücüler ve iş yerleri için, Bakanlık denetimine tabi
            standardize test protokolleri ile güvenilir psikoteknik
            değerlendirmeler sunuyoruz.
          </p>
        </div>

        <div className="home-services__grid">
          {services.map((service) => (
            <article key={service.title} className="card home-services__card">
              <div className="home-services__icon">{service.icon}</div>
              <h5>{service.title}</h5>
              <p className="text-body-sm home-services__description">
                {service.description}
              </p>
              <Link href={service.href} className="home-services__link">
                Detayları Gör →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

