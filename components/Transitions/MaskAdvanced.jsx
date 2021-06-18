import styles from './transitions.module.scss'

const MaskAdvanced = ({ children, isActive, isPrev, isNext, delay, duration, variant }) => {

  return (
    <div
      className={`${isPrev ? "prev" : ""} ${isNext ? "next" : ""} ${variant ? variant == "top" ? styles.maskAdvancedTop : styles.maskAdvancedBottom : "maskAdvancedTop"} ${isActive ? "active" : ""}`}
      style={{ transitionDelay: `${isActive ? `${delay}ms` : `0ms`}`, transitionDuration: `${isActive ? `${duration}ms` : `300ms`}` }}>
      <div className="mskadv-shape" style={{ transitionDelay: `${isActive ? `${delay}ms` : `0ms`}`, transitionDuration: `${isActive ? `${duration}ms` : `300ms`}` }}></div>
      <div className="mskadv-inner" style={{ transitionDelay: `${isActive ? `${delay}ms` : `0ms`}`, transitionDuration: `${isActive ? `${duration}ms` : `300ms`}` }}>{children}</div>
    </div>
  )
}

export default MaskAdvanced;
