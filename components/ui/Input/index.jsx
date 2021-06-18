import { useState, useRef, useEffect } from "react"
import styles from './input.module.scss'
import * as bootstrapValidate from 'bootstrap-validate';

const Input = ({ variant, className, placeholder, name, onChange, defaultValue, type, required, maxLength, pattern }) => {

  const [isFocus, setIsFocus] = useState(false)
  const inputR = useRef(null)
  const [valid, setValid] = useState(null)
  const [value, setValue] = useState(defaultValue ? defaultValue : null)

  useEffect(() => {
    validate();
  }, []);

  const validate = () => {
    // const passwordRegExp =
    //   'regex:^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-])(?!.* ).{10,}$:';
    // if (schemaType === 'string') {
    //   bootstrapValidate(inputR.current, `regex:${pattern}:`, setValidaion);
    // }
    switch (name) {
      case 'email':
        bootstrapValidate(inputR.current, 'email:Enter a valid E-Mail Address!', setValidaion);
        break;
      case 'address':
        bootstrapValidate(inputR.current, 'min:5:Enter a correct Address!', setValidaion);
        break;
      case 'phone':
        bootstrapValidate(inputR.current, 'min:6:Enter a valid Phone!', setValidaion);
        break;
      case 'name':
        bootstrapValidate(inputR.current, 'min:2:Enter at least 2 characters!', setValidaion);
        break;
      case 'lastName':
        bootstrapValidate(inputR.current, 'min:2:Enter at least 2 characters!', setValidaion);
        break;
      case 'city':
        bootstrapValidate(inputR.current, 'min:2:Enter at least 2 characters!', setValidaion);
        break;
      case 'zip':
        bootstrapValidate(inputR.current, 'regex:^(?:[A-Z0-9]+([- ]?[A-Z0-9]+)*)?$:Enter a valid Zip code!', setValidaion);
        break;
      case 'password':
        bootstrapValidate(inputR.current, 'regex:^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-])(?!.* ).{10,}$:Enter a password that contains at least 10 characters, one special character, a capital letter, and a number!', setValidaion);
        break;
      case 'state':
        bootstrapValidate(inputR.current, 'min:2:', setValidaion);
        break;
      case 'card-number':
        bootstrapValidate(inputR.current, 'regex:^[0-9]{16}$:', setValidaion);
        break;
      case 'cardName':
        bootstrapValidate(inputR.current, 'min:2:', setValidaion);
        break;
      case 'cvv':
        bootstrapValidate(inputR.current, 'regex:^[0-9]{3,}$:', setValidaion);
        break;
      case 'expiry':
        //bootstrapValidate(inputR.current, 'regex:^(0[1-9]|1[0-2])\/?([0-9]{2})$:', setValidaion);
        break;
    }
  };

  const setValidaion = (isValid) => {
    setValid(isValid)
  };

  const render = () => {
    switch (variant) {
      case "dashboard":
      case "dashboard-card":
        return <div className={`${styles.input} ${variant ? variant : ""} ${isFocus ? "focus" : ""} ${className ? className : ""} ${valid == null ? "" : valid ? "valid" : "not-valid"}`}>
          <div className={`inputLabel ${value || isFocus ? "not-empty" : ""}`}>{placeholder}</div>
          <input
            type={type ? type : "text"}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(e) => {if(onChange) {onChange(e); setValue(e.target.value)} else {setValue(e.target.value)}}}
            name={name}
            defaultValue={defaultValue}
            required={required ? required : false}
            ref={inputR}
            maxLength={maxLength ? maxLength : 255}
            pattern={pattern}
          />
        </div>
      case "base":
      case "form":
      default:
        return <div className={`${styles.input} ${variant ? variant : ""} ${isFocus ? "focus" : ""} ${className ? className : ""} ${valid == null ? "" : valid ? "valid" : "not-valid"}`}>
          <input
            type={type ? type : "text"}
            placeholder={placeholder}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            name={name}
            defaultValue={defaultValue}
            onChange={onChange}
            required={required ? required : false}
            ref={inputR}
            maxLength={maxLength ? maxLength : 255}
            pattern={pattern}
          />
        </div>
    }
  }

  return render();
}

export default Input;
