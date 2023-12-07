import { useRef } from "react";

import Style from "./index.module.css"

import ContentStatic from "./contentStatic";

const Landing = ({parrafHome}) => {

  const containerFather = useRef(null)

  return (
    <div className={Style["home-page-container"]} ref={containerFather}>

      <ContentStatic parrafHomeP={parrafHome} />

    </div>
  )
}

export default Landing;
