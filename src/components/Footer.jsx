
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="logo">
            <span className="logo-mark">R</span>
            <span className="logo-text">
              ROQ<span>VETA</span>
              <small>DIGITAL</small>
            </span>
          </a>

          <p>Building Your Digital Future..</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Let's Connect</h3>
          <p>Have a project in mind?</p>
          <a href="#contact">Let's Talk →</a>

          <a
            href="https://www.instagram.com/roqveta.digital/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ↗
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ROQVETA Digital. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
