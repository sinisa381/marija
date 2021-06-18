import styles from './button.module.scss'
import Link from 'next/link'
import Icon from "../../Icon"

const Button = ({ children, variant, className, onClick, as, link, isActive, disabled, type }) => {

  const getStyles = () => {
    switch (variant) {
      case "radial-primary":
        return `${styles.radialPrimary} ${disabled ? "disabled" : ""}`
      case "radial-dark":
        return `${styles.button} ${styles.radial} ${styles.dark} ${disabled ? "disabled" : ""}`
      case "dark":
        return `${styles.button} ${styles.dark} ${disabled ? "disabled" : ""}`
      case "transparent":
        return `${styles.button} ${styles.transparent} ${disabled ? "disabled" : ""}`
      case "light-wide":
        return `${styles.button} ${styles.wide} ${styles.light} ${disabled ? "disabled" : ""}`
      case "radial-primary":
        return `${styles.radial} ${styles.primary} ${disabled ? "disabled" : ""}`
      case "footer-link":
        return `${styles.footerLink} ${disabled ? "disabled" : ""}`
      case "footer-social":
        return `${styles.footerSocial} ${disabled ? "disabled" : ""}`
      case "radial-small-primary":
        return `${styles.radialSmall} ${styles.primary} ${disabled ? "disabled" : ""}`
      case "radial-gray-small":
        return `${styles.button} ${styles.gray} ${styles.radialSmall2} ${disabled ? "disabled" : ""}`
      case "radial-white-small":
        return `${styles.button} ${styles.white} ${styles.radialSmall2} ${disabled ? "disabled" : ""}`
      case "rounded-primary-small":
        return `${styles.button} ${styles.primary} ${styles.rounded} ${disabled ? "disabled" : ""}`
      case "rounded-dark-small":
        return `${styles.button} ${styles.gray} ${styles.rounded} ${disabled ? "disabled" : ""}`
      case "link":
        return `${styles.link} ${disabled ? "disabled" : ""}`
      case "link-primary":
        return `${styles.linkPrimary} ${disabled ? "disabled" : ""}`
      case "link-header":
        return `${styles.linkHeader} ${disabled ? "disabled" : ""}`
      default:
        return `${styles.button} ${styles.light} ${disabled ? "disabled" : ""}`
    }
  }

  const render = () => {
    switch (as) {
      case "link":
        return <Link href={`..${link}`} passHref>
          <a className={`${getStyles()} ${className ? className : ""}`} onClick={onClick}>{children}</a>
        </Link>
      case "url":
        return <a className={`${getStyles()} ${className ? className : ""}`} href={link} target="_blank" onClick={onClick}>{children}</a>
      case "collapse":
        return <button onClick={onClick} className={`${getStyles()} ${isActive ? "active" : ""} ${className ? className : ""}`}>
          <div>{children}</div>
          <div className="ml-3"><Icon variant="chevron-up" /></div>
        </button>
      default:
        return <button type={type ? type : "button"} onClick={onClick} className={`${getStyles()} ${className ? className : ""}`}>
          {children}
        </button>
    }
  }

  return render();
}

export default Button;
