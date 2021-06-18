import styles from './progress.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"

const Progress = ({ value, isActive }) => {

  return (
    <>
      <div className={`${styles.progress} ${isActive ? "active" : ""}`}>
        <div><span className={`${typographyStyles.textRegularMd}`}>Your customized gift</span></div>
        <div className={`${styles.progressBar}`}>
          <div style={{maxWidth: `${value}%`}} className={`${styles.progressBarInner}`}>
          </div>
        </div>
        <div><span className={`${typographyStyles.textRegularMd}`}>{value}% complete</span></div>
      </div>
    </>
  )
}

export default Progress;
