function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Codetta Music</h3>
          <p>Bridging music education with professional industry practice.</p>
          <p>
            Website: <a href="https://www.codettamusicgh.com">www.codettamusicgh.com</a>
          </p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Phone: +233 (0) 20 000 0000</p>
          <p>Phone: +233 (0) 24 000 0000</p>
          <p>
            Email: <a href="mailto:codettamusicgh@gmail.com">codettamusicgh@gmail.com</a>
          </p>
        </div>

        <div>
          <h4>Socials</h4>
          <ul className="social-links">
            <li>
              <a href="#" aria-label="Instagram placeholder">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" aria-label="YouTube placeholder">
                YouTube
              </a>
            </li>
            <li>
              <a href="#" aria-label="LinkedIn placeholder">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Codetta Music. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
