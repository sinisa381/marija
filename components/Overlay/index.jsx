import {useEffect, useState, useRef} from "react"
import styles from './overlay.module.scss'
import appConfig from "../../configs/appConfig"

const Overlay = ({children, open, onHide, variant, style, size, position}) => {

  const [isOpen, setIsOpen] = useState(open)
  const container = useRef(null)

  useEffect(()=>{
    window.addEventListener("click", onClick)
    return () => window.removeEventListener("click", onClick)
  },[])

  const onClick = (e) => {
    if(!e.target.closest(".oc") && container.current.classList.contains("active")) {
      setIsOpen(false)
      if(onHide) onHide()
    }
  }

  useEffect(()=>{
    setIsOpen(open)
  }, [open])

  return (
    <div ref={container} style={style} className={`oc ${styles.overlay} ${position ? position : ""} ${size ? size : ""} ${variant ? variant : ""} ${isOpen ? "active" : ""}`}>
      {children}
    </div>
  )
}

export default Overlay;
