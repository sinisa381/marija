import styles from './logo.module.scss'
import appConfig from "../../configs/appConfig"
import Link from 'next/link'

const Logo = ({ isWhite }) => {

  return (
    <>
      <div className={`${styles.logo} ${isWhite ? "white" : ""}`}>
        <Link href="/">
          <a href="/">{appConfig.projectLogo}</a>
        </Link>
      </div>
    </>
  )
}

export default Logo;
