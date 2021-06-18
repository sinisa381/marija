import { useState, useEffect } from "react";
import styles from "./datePicker.module.scss";
import Icon from "../../Icon";
import DatePicker from "react-datepicker";

const DatePickerComp = ({ variant, className, placeholder, options, onChange, defaultValue, id }) => {
  const [isFocus, setIsFocus] = useState(false);
  const [valid, setValid] = useState(null);
  const [startDate, setStartDate] = useState(null);

  useEffect(() => {
    if (defaultValue) setStartDate(new window.Date(defaultValue));
  }, []);
  useEffect(() => {
    onChange({ value: startDate }, id, "event");
  }, [startDate]);

  return (
    <div className={`${styles.datePicker} ${variant ? variant : ""} ${isFocus ? "focus" : ""} ${className ? className : ""} ${valid == null ? "" : valid ? "valid" : "not-valid"}`}>
      <div className={`pickerLabel ${startDate || isFocus ? "not-empty" : ""}`}>{placeholder}</div>
      <DatePicker dateFormat="MMMM d" onFocus={() => setIsFocus(true)} onBlur={() => setIsFocus(false)} selected={startDate} onChange={(date) => setStartDate(date)} />
      <div className={`${styles.datePickerIcon}`}>
        <Icon variant="calendarN" />
      </div>
    </div>
  );
};

export default DatePickerComp;
