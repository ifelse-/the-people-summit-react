import React from "react";
import { Input, DatePicker } from "antd";

import styles from './index.module.css';

interface IProps {
    [propName: string]: any
}

const CustomInput = ({ className, multiple, type, onChange, size, ...rest }:IProps) =>  {

    return multiple ? (
      <Input.TextArea
        {...rest}
        rows={4}
        className={`${styles[`custom-input`]} ${styles[className]} ${styles[size]}`}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : type === "password" ? (
      <Input.Password
        {...rest}
        className={`${styles[`custom-input`]} ${styles[className]} ${styles[size]}`}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : type === "time" ? (
      <DatePicker
        showTime
        className={`${styles[`custom-input`]} ${styles[className]} ${styles[size]}`}
        style={{ width: "100%" }}
        onChange={(e) => onChange(e)}
        format="YYYY/MM/DD HH:mm"
        {...rest}
      />
    ) :  type === "color" ? (
      <input
        {...rest}
        type="color"
        className={`${styles[`custom-input`]} ${styles[className]} ${styles[size]}`}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <Input
        {...rest}
        className={`${styles[`custom-input`]} ${styles[className]} ${styles[size]}`}
        onChange={(e) => onChange(e.target.value)}
      />
    );
}

export default CustomInput;
