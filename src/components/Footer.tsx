import './Footer.css'
const Footer = () => {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} Falcon Auto Paint Distribution.
      All rights reserved.
    </footer>
  );
};

export default Footer;
