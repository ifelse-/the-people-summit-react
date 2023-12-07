import React,{Component}from "react";
import { Button } from "antd";

import styles from './index.module.css';

interface IProps {
    text?: string,
    type?: string,
    size?: string,
    className?: string,
    [propName: string]: any
}
  
interface SProps {
    text: "",
    type: "primary",
    size: "lg",
}

class CustomButton extends Component<IProps, SProps> {
  render() {
    const { text, type, size, className, ...rest } = this.props;
    
    return (
      <Button
        className={`${styles[`custom-button-${type}`]} ${styles[className]} ${styles[size]}`}
        {...rest}
      >
        {text}
      </Button>
    );
  }
}

export default CustomButton;
