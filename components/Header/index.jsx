import { Button } from "react-bootstrap"
import styles from './header.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import AccountMenu from "../../components/AccountMenu"
import Notifications from "../../components/Notifications"

const Header = ({ title }) => {

  return (
    <div className={`${styles.header}`}>
      <div><h1 className={`${typographyStyles.titleDashboard}`}>{title}</h1></div>
      <div>
        <Notifications className="mr-5" />
        <AccountMenu />
      </div>
    </div>
  )
}

export default Header;
