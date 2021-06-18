import styles from './transitions.module.scss'

const Mask = ({ children, isActive, isPrev, isNext, delay, duration, variant, isStayVisible }) => {

  return (
    <div
      className={`${isPrev ? "prev" : ""} ${isStayVisible ? "stay-visible" : ""} ${isNext ? "next" : ""} ${variant ? variant == "top" ? styles.maskTop : styles.maskBottom : "maskTop"} ${isActive ? "active" : ""}`}
      style={{ transitionDelay: `${isActive ? `${delay}ms` : `0ms`}`, transitionDuration: `${isActive ? `${duration}ms` : `300ms`}` }}>
      {children}
    </div>
  )
}

export default Mask;
