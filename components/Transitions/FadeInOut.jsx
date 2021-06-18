import styles from './transitions.module.scss'

const FadeInOut = ({ children, isActive, isNext, isPrev, delay, duration }) => {

  return (
    <div
      className={`${isNext ? "next" : ""} ${isPrev ? "prev" : ""} ${styles.fadeInOut} ${isActive ? "active" : ""}`}
      style={{ transitionDelay: `${isActive ? `${delay}ms` : `0ms`}`, transitionDuration: `${isActive ? `${duration}ms` : `300ms`}` }}>
      {children}
    </div>
  )
}

export default FadeInOut;
