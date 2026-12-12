
function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">

        {/* Section Heading */}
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

        {/* Project Card */}
        <div className="portfolio-card">

          <div className="portfolio-content">

            <span className="project-category">
              WEBSITE DESIGN CONCEPT
            </span>

            <h3>Restaurant Website</h3>

            <p>
              A modern and responsive restaurant website concept
              designed to showcase a brand, highlight its offerings
              and create a better online experience for customers.
            </p>

            {/* Project Services */}
            <div className="project-services">
              <span>Web Development</span>
              <span>UI Design</span>
              <span>Responsive Design</span>
            </div>

            <span className="project-category">
              CONCEPT PROJECT
            </span>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
