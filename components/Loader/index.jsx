import React from "react"
import Icon from "../Icon"
import styles from './loader.module.scss'

const Loader = ({variant}) => {

  return (
    <div className={`${styles.loader} ${variant ? variant : ""}`}>
      <Icon variant="loader" />
    </div>
  );
}

export default Loader;