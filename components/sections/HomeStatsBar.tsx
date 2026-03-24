export function HomeStatsBar() {
  const stats = [
    { value: "15.000+", label: "Değerlendirilen Birey" },
    { value: "8", label: "Yıllık Deneyim" },
    { value: "12", label: "Uzman Personel" },
    { value: "100%", label: "Sağlık Bakanlığı Uyumluluğu" },
  ];

  return (
    <section className="home-stats">
      <div className="container home-stats__inner">
        {stats.map((stat) => (
          <div key={stat.label} className="home-stats__item">
            <p className="home-stats__value">{stat.value}</p>
            <p className="home-stats__label text-caption">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

