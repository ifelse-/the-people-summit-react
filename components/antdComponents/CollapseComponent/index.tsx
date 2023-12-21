import React, { useState, useRef } from "react";
// import { connect } from "react-redux";
// import PropTypes from "prop-types";
// import NoItemsMessageCard from "components/NoItemsMessageCard";
// import Arrow from "../../images/arrow-conference.svg";
import Arrow from "../../../public/img/arrow-conference.svg";
import NoItemsMessageCard from "../NoItemsMessageCard";

import Style from "./index.module.css";
// import "./style.scss";

const CollapseComponent = ({
  informationCollapse,
  dataIterated,
  dataStatic,
  className,
  buttons,
  index,
  bulMessage,
  bulShowMore = false,
  bulArrow = true,
}: any) => {
  const [visibleConfirmApply, setVisibleConfirmApply] = useState(false);
  const memberRef = useRef();

  const collapseFunction = () => {
    if (visibleConfirmApply !== true) {
      // memberRef?.current?.scroll(0, 0)
      if (memberRef && memberRef.current) {
        (memberRef.current as HTMLElement).scroll(0, 0);
      }
      setVisibleConfirmApply(true);
    } else {
      setVisibleConfirmApply(false);
    }
  };
  
  return (
    <>
      <div
        className={Style[className]}
        key={index}
        style={bulArrow ? {background: 'rgb(91 38 225 / 48%)', color: 'white'} : { marginLeft: "0px", boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px" }}
      >
        {bulArrow && <img className={Style["arrow"]} src={Arrow.src} alt="arrow" />}
        {bulArrow && <div className={Style["detail-border"]}></div>}
        {informationCollapse}
        <div className={Style["container-button"]}>{buttons}</div>
        {bulShowMore && (
          <p
            className={Style["button-more-information"]}
            onClick={() => {
              collapseFunction();
            }}
          >
            {`${visibleConfirmApply ? "Less" : "More"} information`}
          </p>
        )}
        <div
          className={Style[`${visibleConfirmApply ? "collapseContaintTrue" : "collapseContaintFalse"}`]}
          ref={memberRef}
          style={{ opacity: `${visibleConfirmApply ? "100%" : "0%"}` }}
        >
          {dataIterated?.props?.children?.length > 0 && dataIterated?.props?.children?.length !== undefined ? (
            <>
              {dataStatic}
              {dataIterated}
            </>
          ) : (
            <>
              {dataStatic}
              {bulMessage ? <NoItemsMessageCard message={`There aren't members in this panel.`} /> : <div></div>}
            </>
          )}
        </div>
      </div>
    </>
  );
};

// const mapStateToProps = (state, props) => ({});

// const mapDispatchToProps = {

// };

// CollapseComponent.propTypes = {
//     informationCollapse: PropTypes.element,
//     dataIterated: PropTypes.element,
//     dataStatic: PropTypes.element,
//     buttons: PropTypes.element,
//     className: PropTypes.string,
//     index: PropTypes.number,
//     bulMessage: PropTypes.bool,
//     bulArrow: PropTypes.bool,
// };

// CollapseComponent.defaultProps = {
//     informationCollapse: <></>,
//     dataIterated: <></>,
//     dataStatic: <></>,
//     buttons: <></>,
//     className: "",
//     index: -1,
//     bulMessage: true,
//     bulArrow: true,
// };

// export default connect(mapStateToProps, mapDispatchToProps)(CollapseComponent);
export default CollapseComponent;
