import './Footer.scss'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__logo">Kasa</p>
      <p className="footer__copyright">&copy; {currentYear} Kasa. All rights reserved</p>
    </footer>
  )
}

export default Footer
