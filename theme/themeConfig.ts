import type { ThemeConfig } from "antd";

const theme: ThemeConfig = {
  token: {
    fontSize: 16,
    colorPrimary: "#E9E9E9",
  },
  components: {
    Avatar: {
      containerSize: 37,
    },
    Tabs:{
      itemColor: '#776788'
    }
  },
};

export default theme;
