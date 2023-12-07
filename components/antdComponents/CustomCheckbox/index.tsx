import React from "react";
import { Checkbox } from "antd";

import styles from "./index.module.css";

const CustomCheckbox = ({ type, className, children, size, ...params }: any) => (
  <Checkbox className={`${styles[`custom-button-${type}`]} ${styles[className]} ${styles[size]}`} {...params}>
    {children}
  </Checkbox>
);

export default CustomCheckbox;
