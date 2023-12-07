import React from "react";
import { Modal } from "antd";
import Login from "../../containers/Login"

import Style from "./index.module.css";

const LoginModal = ({ openModal, closeModal, isLoginBul }) => {

  return (
    <div>
      <Modal
        className={Style["modal-login"]}
        width={"480px"}
        footer={null}
        style={{ height: "auto", top:'50px'}}
        open={openModal}
        onCancel={() => closeModal(false)}
      >
        {/* <iframe ref={iframeRef} src={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}/loginbridge`} width={"100%"} /> */}
        <Login
          modal={() => {closeModal(false)}}
          onClose={() => {closeModal(false)}}
          isLoginBul={isLoginBul}
        />
      </Modal>
    </div>
  );
};

export default LoginModal;
