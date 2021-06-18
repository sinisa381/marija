import { useState, useRef, useEffect } from "react"
import styles from './search.module.scss'
import Icon from "../../Icon"

const Search = ({ variant, className, placeholder, name, onChange, defaultValue, type, required }) => {

  const [isFocus, setIsFocus] = useState(false)
  const inputR = useRef(null)
  const [valid, setValid] = useState(null)
  const [value, setValue] = useState("")

  useEffect(() => {

  }, []);

  return <div className={`${styles.search} ${variant ? variant : ""} ${isFocus ? "focus" : ""} ${className ? className : ""} ${valid == null ? "" : valid ? "valid" : "not-valid"}`}>
    <div className={`searchIcon`}><Icon variant="search" /></div>
    <input
      type={type ? type : "text"}
      placeholder={placeholder}
      onFocus={() => setIsFocus(true)}
      onBlur={() => setIsFocus(false)}
      name={name}
      value={value}
      onChange={(e) => {
        setValue(e.target.value)
        if(onChange) onChange(e.target.value)
      }}
      required={required ? required : false}
      ref={inputR}
    />
    {value && <div onClick={()=> {
      setValue("")
      if(onChange) onChange("")
    }} className={`${styles.close} link`}><Icon variant="close" /></div>}
  </div>;
}

export default Search;
