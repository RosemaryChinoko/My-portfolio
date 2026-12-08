import { FaGithub, FaLinkedinIn, FaTiktok, FaArrowUp } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'
import './Footer.css'

const links = [
  { label: 'Email', href: 'mailto:rosemarychinoko@gmail.com', icon: SiGmail, color: '#EA4335' },
  { label: 'GitHub', href: 'https://github.com/RosemaryChinoko', icon: FaGithub, color: '#24292f' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rosiemarie', icon: FaLinkedinIn, color: '#0A66C2' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@miss_it.mw', icon: FaTiktok, color: '#000000' },
  { label: 'Back to top', href: '#top', icon: FaArrowUp, color: '#5a62c8' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {year} Rosemary Chinoko</span>

        <nav className="footer-links" aria-label="Footer">
          {links.map(({ label, href, icon: Icon, color }) => {
            const external = href.startsWith('http')
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                style={{ '--brand': color}}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
              >
                <Icon />
              </a>
            )
          })}
        </nav>
      </div>
    </footer>
  )
}

export default Footer