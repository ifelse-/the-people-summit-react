import React, { useState } from "react";
import { Tabs } from "antd";
import Style from "./index.module.css";

const { TabPane } = Tabs;

const TabData = [
  {
    title: "Upcoming events",
    content: () => <div>Content 1</div>,
  },
  {
    title: "My events",
    content: () => <div>Content 2</div>,
  },
];

const CustomTabs = ({ current, className, data, onChange, functionClass, tabBarExtraContent, ...rest }: any) => {
  const [classCouncilTap, setClassCouncilTap] = useState("");

  const onTabChange = (tab) => {
    if (tab === "2" && data[2].title === "Council Members") {
      if (functionClass !== undefined) {
        functionClass("search-results-container-members");
      }
      setClassCouncilTap("custom-tabs-tabpane");
    } else {
      if (functionClass !== undefined) {
        functionClass("search-results-container");
      }
      setClassCouncilTap("");
    }

    onChange(tab);
  };

  return (
    <Tabs
      {...rest}
      className={`${Style["custom-tabs"]} ${Style[className]}`}
      activeKey={current}
      // style={{ background: "red" }}
      onChange={onTabChange}
      tabBarExtraContent={tabBarExtraContent === undefined ? null : tabBarExtraContent}
    >
      {data.map((tab, index: number) => (
        <TabPane
          className={Style[classCouncilTap]}
          tab={tab.title}
          disabled={tab?.disabled}
          key={index.toString()}
          // style={{ minHeight: "100vh", background: "red" }}
          style={{ background: "white" }}
        >
          {tab.content()}
        </TabPane>
      ))}
    </Tabs>
  );
};

// CustomTabs.propTypes = {
//   current: PropTypes.string,
//   className: PropTypes.string,
//   data: PropTypes.array,
//   onChange: PropTypes.func,
//   tabBarExtraContent: PropTypes.element,
// };

// CustomTabs.defaultProps = {
//   current: "0",
//   className: "",
//   data: TabData,
//   onChange: () => {},
//   tabBarExtraContent: undefined,
// };

export default CustomTabs;
