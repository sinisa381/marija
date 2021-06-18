import { Button } from "react-bootstrap"
import styles from './block.module.scss'

const BlockRecepient = ({isSelected, onClick, className, children, variant}) => {

  return (
    <>
      <div onClick={onClick} className={`${styles.blockRecepient} ${variant ? variant : ""} ${className ? className : ""} ${isSelected ? "selected" : ""} link`}>
        {children}
      </div>
    </>
  )
}

export default BlockRecepient;
