import { useState, useEffect, useRef } from "react"
import styles from './layout.module.scss'
import Router from "next/router"

const Layout = ({ children, variant }) => {

  const render = () => {
    switch (variant) {
      case "dashboard":
        return <div className={`${styles.layoutDashboard}`}>
          <div>{children[0]}</div>
          <div>{children[1]}</div>
        </div>

      default:
        return <div className={`${styles.layout}`}>
          {children}
        </div>
    }
  }

  return render()
}

export default Layout;
