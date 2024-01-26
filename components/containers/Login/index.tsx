import React, { useState, useContext, useEffect } from "react";
import { Form, Modal } from "antd";
import Link from "next/link";
import Image from "next/image";

import { Context } from '../../../context';
import { CustomButton } from "../../../components";
import { CloseCircleFilled } from '@ant-design/icons'

import { INTERNAL_LINKS } from "../../../enum";

import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
// import AuthAlert from "containers/AuthAlert";

import IconLogo from "../../../public/img/logo-sidebar.svg";
import IconBack from "../../../public/img/icon-back.svg";
import IconPlus from "../../../public/img/icon-plus.svg";

import Style from './index.module.css';


const Login = ({onClose=(bul:any) => {},confirm=() => {},modal=(bul:any) => {},isLoginBul = true}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showFirewall, setShowFirewall] = useState(false);
  const [bulModal, setBulModal] = useState(false)

  const [signupStep, setSignupStep] = useState(0);
  const [prevAreaValues, setPrevAreaVaues] = useState([]);
  const [signupValues, setSignupValues] = useState({});

  const {login,signup} = useContext(Context)

  const refForm = React.useRef(null);

  useEffect(() => {
    setIsLogin(isLoginBul)
  },[isLoginBul])

  const onFinish = (values) => {
    if (isLogin) {
      const { email, password } = values;
      login({payload:{email, password,bulCase:true, callback: () => {
        modal(false)
        onClose(false)
      },callback2: () => {
        setBulModal(true)
        setTimeout(() => {
          setBulModal(false)
        }, 2500);
      }}});
    } else {
      let newSignupValues = {
        ...signupValues,
        ...values,
      };
      setSignupValues(newSignupValues);
      if (signupStep !== 3) {
        setSignupStep(signupStep + 1);
      }
      if (signupStep === 3) {
        signup({payload:{ ...newSignupValues , bulCase:true, callback: () => {
          modal(false)
          onClose(false)
          setTimeout(() => {
            setBulModal(false)
          }, 2500);
        }}});
        confirm();
      }
    }
  };

  const onFinishFailed = () => { };

  const onValuesChange = (values) => {
    if (values && values.recentWorkArea !== undefined) {
      if (
        !prevAreaValues.includes("all") &&
        values.recentWorkArea.includes("all")
      ) {
        if (refForm && refForm.current) {
          refForm.current.setFieldsValue({
            recentWorkArea: ["all"],
          });
          setPrevAreaVaues(["all"]);
        }
      } else if (
        prevAreaValues.includes("all") &&
        values.recentWorkArea.includes("all")
      ) {
        if (refForm && refForm.current) {
          refForm.current.setFieldsValue({
            recentWorkArea: values.recentWorkArea.filter((v) => v !== "all"),
          });
          setPrevAreaVaues(values.recentWorkArea.filter((v) => v !== "all"));
        }
      }
    }
  };

  const onChangeType = () => {
    setIsLogin((prev) => !prev);
  };

  const planUpgrade = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Emitter.emit(EVENT_TYPES.OPEN_PAYMENT_MODAL);
  };

  const onBackSignup = () => {
    setSignupStep(Math.max(signupStep - 1, 0));
  };

  const closeFirewall = () => {
    setShowFirewall(false);
    if (onClose && (window.location.pathname.substring(0, 15) !== INTERNAL_LINKS.CREATORS && window.location.pathname.substring(0, 15) !== INTERNAL_LINKS.LANDING_PAGUE)) {
      onClose(false);
    }
  };

  return (
    <div className={Style["login-page-2"]}>
      {showFirewall && (
        <div className={Style["event-card-firewall"]} onClick={closeFirewall}>
          <div className={Style["upgrade-notification-panel"]} onClick={planUpgrade}>
            <h3>
              This event requires a PREMIUM Membership to join. Click here to
              upgrate to a Premium Membership and get unlimited access to the
              LAB features.
            </h3>
          </div>
        </div>
      )}
      <div className={Style["login-dialog"]}>
        <div className={Style["login-dialog-header"]}>
          <h3>{isLogin ? "Log In" : "Sign up"}</h3>
          <div className={Style["login-dialog-logo"]} style={{borderRadius:'50%',background:'white'}}>
            <Image fill={true} src={IconLogo} alt="login-logo" />
          </div>
        </div>

        {/* {match.params.sentEmail === "passwordRecoverySent" && (
          <AuthAlert
            title="Check your inbox"
            message="We will send you an email with the instructions on how to reset your password."
          />
        )} */}

        <Form
          ref={refForm}
          layout="vertical"
          className={Style["login-dialog-form"]}
          name="basic"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          onValuesChange={onValuesChange}
        >
          {(window.location.pathname !== INTERNAL_LINKS.LOGIN) && (
            <div className={Style["container-icon-close"]}>
              <Image fill={true} className={Style["icon-close"]} onClick={() => { modal(false) }} src={IconPlus} alt="icon-close" />
            </div>
          )}
          <div className={Style["login-dialog-content"]}>
            {!isLogin && signupStep > 0 && (
              <div className={Style["login-dialog-content-back"]} onClick={onBackSignup}>
                <Image fill={true} src={IconBack} alt="icon-back" />
              </div>
            )}
            {isLogin ? <LoginForm /> : <SignupForm step={signupStep} />}
          </div>
          <div className={Style["login-dialog-footer"]}>
            {/* <span className={Style["login-dialog-footer-error">{error}</span> */}
            <CustomButton
              htmlType="submit"
              text={isLogin ? "Log In" : signupStep === 3 ? "Sign up" : "Next"}
              type="primary"
              size="lg"
              style={{width:'100%'}}
            />
            <div className={Style["login-dialog-footer-bottom"]}>
              <Link
                href={INTERNAL_LINKS.PASSWORD_RECOVERY}
                className={Style["forgot-password"]}
                style={{color:'#697077', fontWeight:'bold'}}
              >
                Forgot password?
              </Link>
              <div className={Style["login-dialog-footer-category"]}>
                <span className={Style["account-desc"]}>
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </span>
                <span className={Style["signup-select"]} onClick={onChangeType}>
                  {isLogin ? "Sign up?" : "Log in?"}
                </span>
              </div>
              <div className={Style["term-and-conditions"]}>
                <Link href={INTERNAL_LINKS.TERMSOFUSE}>Terms and Conditions</Link>
              </div>
            </div>
          </div>
        </Form>
      </div>
      <Modal
        className={Style["modal-login"]}
        width={"500px"}
        footer={null}
        style={{ height: "auto", top:'50px'}}
        open={bulModal}
        onCancel={() => setBulModal(false)}
      >
        <div className={Style["login-page-2"]}>
          <div className={Style["login-dialog"]}>
            <div className={Style["login-dialog-header"]} style={{padding:'40px'}}>
              <h2 style={{color:'black',marginTop:'20px',fontWeight:'normal', textAlign:'center', fontSize:'20px'}}>Your registration to The People Summit is confirmed. You will receive further information via email. Thank you!</h2>
              <div className={Style["login-dialog-logo"]} style={{borderRadius:'50%',background:'white'}}>
                <Image fill={true} src={IconLogo} alt="login-logo" />
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Login;
