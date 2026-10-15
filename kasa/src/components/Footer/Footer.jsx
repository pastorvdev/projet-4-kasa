import logo from '../../assets/logo-white.svg'
import './Footer.scss'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <img className="footer__logo" src={logo} alt="Kasa" />
      <p className="footer__copyright">&copy; {currentYear} Kasa. All rights reserved</p>
    </footer>
  )
}

export default Footer
