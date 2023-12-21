import React, { useState, useRef } from "react";
import NoItemsMessageCard from "../../../components/antdComponents/NoItemsMessageCard";
import Arrow from "../../images/arrow-conference.svg"

import Style from "./index.module.css";

const CollapseComponentConference = ({
    informationCollapse,
    dataIterated,
    dataStatic,
    className,
    buttons,
    index,
    bulMessage,
    bulShowMore = true,
    bulArrow,
}) => {

    const [visibleConfirmApply, setVisibleConfirmApply] = useState(false);
    const memberRef = useRef(null);


    const collapseFunction = () => {
        if (visibleConfirmApply !== true) {
            memberRef.current.scroll(0, 0)
            setVisibleConfirmApply(true)
        } else {
            setVisibleConfirmApply(false)
        }
    }

    return (
        <>

            <div className={className} key={index} style={bulArrow ? {background: 'rgb(91 38 225 / 48%)', color: 'white'} : { marginLeft: "0px", boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px" }}>
                {bulArrow && <img className={Style["arrow"]} src={Arrow} alt="arrow" />}
                {bulArrow && <div className={Style["detail-border"]}></div>}
                {informationCollapse}
                <div className={Style["container-button"]}>
                    {buttons}
                </div>
                {bulShowMore && <p className="button-more-information" onClick={() => { collapseFunction() }}>
                    {`${visibleConfirmApply ? "Less" : "More"} information`}
                </p>}
                <div
                    className={`${visibleConfirmApply ? "collapseContaintTrue" : "collapseContaintFalse"}`}
                    ref={memberRef}
                    style={{ opacity: `${visibleConfirmApply ? "100%" : "0%"}` }}
                >
                    {
                        (dataIterated?.props?.children?.length > 0 && dataIterated?.props?.children?.length !== undefined) ? (
                            <>
                                {dataStatic}
                                {dataIterated}
                            </>
                        ) : (
                            <>
                                {dataStatic}
                                {bulMessage
                                    ? (
                                        <NoItemsMessageCard
                                            message={`There aren't members in this panel.`}
                                        />
                                    ) : <div></div>}

                            </>
                        )
                    }
                </div>
            </div>
        </>
    );
};

export default CollapseComponentConference;