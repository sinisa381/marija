import { useState, useEffect } from "react"
import styles from './notifications.module.scss'
import appConfig from "../../configs/appConfig"
import Icon from "../Icon"
import Overlay from "../../components/Overlay"
import presetsStyles from "../../styles/global/presets.module.scss"
import typographyStyles from "../../styles/global/typography.module.scss"

const Notifications = ({ className }) => {

  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(()=>{
    window.innerWidth < 560 ? setIsMobile(true) : setIsMobile(false)
  },[])

  return (
    <div className={`${styles.notifications} ${className ? className : ""}`}>
      <div onClick={() => setIsOpen(!isOpen)} className={`${styles.icon}`}><Icon variant="notification" /></div>
      <Overlay size="md" style={{ bottom: "-30px", right: `${isMobile ? "-70px" : "10px"}` }} onHide={() => setIsOpen(false)} open={isOpen}>
        {appConfig.notifications.map((notification, i) => (
          <div className={`${styles.notificationRow} ${i == appConfig.notifications.length-1 ? "last" : ""}`} key={`not-${i}`}>
            <div>
              <span className={`${presetsStyles.dotPrimary} mr-4`}></span>
            </div>
            <div>
              <div className="mb-1">
                <span className={`${typographyStyles.textMediumSm}`} dangerouslySetInnerHTML={{ __html: notification.title }}></span>
              </div>
              <div>
                <span dangerouslySetInnerHTML={{ __html: notification.description }}></span>
              </div>
            </div>
          </div>
        ))}
      </Overlay>
    </div>
  )
}

export default Notifications;
