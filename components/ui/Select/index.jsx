import { useState, useRef, useEffect } from "react"
import styles from './select.module.scss'
import Icon from "../../Icon"
import Select, { components } from "react-select"
import { customSingleValue, scrollBar } from '../Helpers/UiComponents'
import presetsStyles from "../../../styles/global/presets.module.scss"

const SelectInput = ({ variant, className, placeholder, options, onChange, defaultValue, name }) => {

  const [isFocus, setIsFocus] = useState(false)
  const inputR = useRef(null)
  const [valid, setValid] = useState(null)
  const [value, setValue] = useState(defaultValue ? defaultValue : null)

  useEffect(() => {

  }, []);

  const DropdownIndicator = props => {
    return (
      components.DropdownIndicator && (
        <components.DropdownIndicator {...props}>
          <Icon variant="arrow-triangle-down" />
        </components.DropdownIndicator>
      )
    );
  }

  return <div className={`${styles.select} ${variant ? variant : ""} ${isFocus ? "focus" : ""} ${className ? className : ""} ${valid == null ? "" : valid ? "valid" : "not-valid"}`}>
    <div className={`selectLabel ${value ? "not-empty" : ""}`}>{placeholder}</div>
    <Select
      defaultValue = {defaultValue}
      placeholder=""
      onChange={(e) => {if(onChange) {onChange(e); setValue(e)} else {setValue(e)}}}
      className={`${presetsStyles.selectLight} bordered link w-100`}
      classNamePrefix={'acr-select'}
      options={options}
      name={name}
      onFocus={()=>setIsFocus(true)}
      onBlur={()=>setIsFocus(false)}
      components={{
        SingleValue: customSingleValue,
        MenuList: scrollBar,
        DropdownIndicator
      }}
    />
  </div>;
}

export default SelectInput;
