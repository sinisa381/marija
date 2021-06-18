import styles from './section.module.scss'

const Section = ({ children, className, isAuto }) => {

  return (
    <div className={`${styles.section} ${className ? className : ""} ${isAuto ? "auto" : ""}`}>
        {children}
    </div>
  )
}

export default Section;
