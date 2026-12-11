
function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">

        <div className="section-heading">
          <span className="section-tag">OUR WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Creative digital experiences built to help businesses
            grow and stand out.
          </p>
        </div>

        <div className="portfolio-card">
          <div className="portfolio-content">

            <span className="project-category">
              RESTAURANT WEBSITE
            </span>

            <h3>Cafe 45</h3>

            <p>
              A modern restaurant website designed to showcase
              the brand, create an engaging experience and help
              customers explore the restaurant online.
            </p>

            <div className="project-services">
              <span>Web Development</span>
              <span>UI Design</span>
              <span>Responsive Design</span>
            </div>

            <a
              href="https://cafe45-demo.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-button"
            >
              View Live Project ↗
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
