import { FaLinkedinIn, FaTiktok, FaSpotify } from 'react-icons/fa'
import './SocialMediaIcons.css'

function SocialMediaIcons({ icons = [] }) {
  const iconMap = {
    linkedin: FaLinkedinIn,
    tiktok: FaTiktok,
    spotify: FaSpotify
  }

  return (
    <div className="social-media-icons">
      {icons.map((social, index) => {
        const IconComponent = iconMap[social.name]
        if (!IconComponent) return null
        
        return (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label={social.name}
          >
            <IconComponent />
          </a>
        )
      })}
    </div>
  )
}

export default SocialMediaIcons

