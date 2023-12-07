import React from "react";
// import PropTypes from "prop-types";

import IconCalendar from "../../../public/img/icon-no-event.svg";

// import "./style.scss";
import Style from "./index.module.css";

const NoItemsMessageCard = ({ message = "", icon = "" }: any) => (
  <div className={Style["no-items-card"]}>
    <div className={Style["no-items-card-icon"]}>
      <img src={icon?.length === 0 ? IconCalendar : icon} alt="no-items-img" />
    </div>
    <span className={Style["no-items-card-desc"]}>{message}</span>
  </div>
);

// NoItemsMessageCard.propTypes = {
//   message: PropTypes.string,
//   icon: PropTypes.string,
// };

// NoItemsMessageCard.defaultProps = {
//   message: "There are no items for you at the moment",
//   icon: "", // the icon must come already imported
// };

export default NoItemsMessageCard;
