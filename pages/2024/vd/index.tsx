import { useEffect, useContext, useRef } from "react";
import { useRouter } from "next/router";
import { INTERNAL_LINKS } from "../../../enum";
import { Spin } from "antd";
import Image from "next/image";

import { Context } from "../../../context";
import IconLoading from "../../../public/img/icon-loading.gif";

const Vd = () => {
  const { getFilesPostById } = useContext(Context);
  const router = useRouter();
  let clock = useRef(null);

  useEffect(() => {
    try {
      if (clock.current) {
        clearTimeout(clock.current);
      }
      clock.current = setTimeout(() => {
        let id = JSON.parse(
          `{${window.location.search.replaceAll("?id=", '"id":"')}"}`
        ).id;
        getFilesPostById({
          id,
          callback: () => {
            //    router.push(INTERNAL_LINKS.LANDING_PAGUE);
          },
        });
      }, 1000);
    } catch (er) {
      console.log(er);
    }
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      <Spin
        indicator={
          <Image
            style={{ fontSize: "200px" }}
            src={IconLoading}
            alt="loading-img"
          />
        }
      />
    </div>
  );
};

export default Vd;
