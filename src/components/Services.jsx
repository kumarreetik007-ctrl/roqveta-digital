
function Services() {
  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "Modern, responsive and high-performance websites for your business.",
      icon: "🌐",
    },
    {
      number: "02",
      title: "UI/UX Design",
      description:
        "Beautiful and user-friendly designs that create better experiences.",
      icon: "🎨",
    },
    {
      number: "03",
      title: "Digital Marketing",
      description:
        "Smart marketing strategies to increase your online visibility.",
      icon: "📈",
    },
    {
      number: "04",
      title: "Brand Identity",
      description:
        "Build a strong and memorable identity for your business.",
      icon: "✦",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="section-heading">
        <span>WHAT WE DO</span>
        <h2>Solutions That Drive <span>Growth.</span></h2>
        <p>
          We combine creativity, technology and strategy
          to build digital experiences.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <span className="service-number">
              {service.number}
            </span>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <a href="#contact">Explore More →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;

