import { useEffect, useRef, useState, useContext } from 'react'
import styles from './pageTransition.module.scss'
import { Context } from "../../context/context"
import appConfig from "../../configs/appConfig"

const PageTransition = ({ isLoading }) => {

  const [state, setState] = useState("loaded")
  const time = useRef("")
  const delay = appConfig.speed * 2;

  useEffect(()=>{

    if(isLoading) {
      time.current = Date.now()
      setState("start")
    }else {
      const delta = Date.now() - time.current

      setTimeout(()=>{
        setState("end")

        setTimeout(()=>{
          setState("")
        }, appConfig.speed )

      }, delta < delay ? delay - delta : 0 )

    }

  },[isLoading])

  return <div className={`${styles.pageTransition} ${state}`}> </div>

}

export default PageTransition;
