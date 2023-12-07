import React, {useContext, useState, useEffect} from "react";
import Style from "./index.module.css";

import { GetStaticProps, NextPage } from "next";
import { Context } from "../../context";

import { Layout } from "../../components";
import { Button, Form, FormItemProps, Input, Select, Modal } from "antd";
const { TextArea } = Input;
import {CASE_PARRAF, CONTACT_COUNTRIES} from "../../enum"
import { getOneParrafEndPoint } from "../../api";

const Community: NextPage<any> = ({parrafContact}) => {
  const [loading, setLoading] = useState(false)
  const [text,setText] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [form] = Form.useForm();
 
  const MyFormItemContext = React.createContext<(string | number)[]>([]);

  const { contact } = useContext(Context)
  // const { parrafContact } = parraf

  useEffect(() => {
    if(parrafContact.id){
      setText(JSON.parse(parrafContact.text))
    }
  },[parrafContact]) 
  interface MyFormItemGroupProps {
    prefix: string | number | (string | number)[];
    children: React.ReactNode;
  }

  function toArr(str: string | number | (string | number)[]): (string | number)[] {
    return Array.isArray(str) ? str : [str];
  }

  const MyFormItemGroup = ({ prefix, children }: MyFormItemGroupProps) => {
    const prefixPath = React.useContext(MyFormItemContext);
    const concatPath = React.useMemo(() => [...prefixPath, ...toArr(prefix)], [prefixPath, prefix]);

    return <MyFormItemContext.Provider value={concatPath}>{children}</MyFormItemContext.Provider>;
  };

  const MyFormItem = ({ name, ...props }: FormItemProps) => {
    const prefixPath = React.useContext(MyFormItemContext);
    const concatName = name !== undefined ? [...prefixPath, ...toArr(name)] : undefined;

    return <Form.Item name={concatName} {...props} />;
  };

  const onFinish = (value: any) => {
    setLoading(true)
    contact({data:value.user,callback:() => {
      setLoading(false)
      setOpenModal(true)
    }});
  };


  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Send Your inquiry | Partnership And Sponsorships')}&imageUrl=${encodeURIComponent(JSON.parse(parrafContact.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  const filterOption = (input: string, option?: { label: string; value: string }) =>
  (option?.label ?? '').toLowerCase().includes(input.toLowerCase());


  return (
    <Layout title="Send Your inquiry | Partnership And Sponsorships" image={imageUrl} description={`${JSON.parse(parrafContact.text)['metaheader']}`} canonical={'https://hackinghrlab.io/contact'}>
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >Contact Us And Partner With Us</h1>
      <div className={Style["container-first-contact"]} id="about">
        <div className={Style["container-h1-first-contact"]}>
          <h2 id={`${text[1]?.slice(0,20)}1`}>{text[1]}</h2>
          <div className={Style["img-line"]}></div>
          <div className={Style["container-p-first-contact"]}>
            <p id={`${text[2]?.slice(0,20)}2`}>{text[2]}</p>
          </div>
        </div>
      </div>
      <div className={Style["container-second-contact"]}>
        <div className={Style["container-form-contact"]}>
          <Form name="form_item_path" layout="vertical" onFinish={onFinish} form={form}>
            <MyFormItemGroup prefix={["user"]}>
              <div className={Style["container-inputs-contact"]}>
                {/* <MyFormItemGroup prefix={["name"]}> */}
                <MyFormItem name="firstName"  id={`${text[3]?.slice(0,20)}3`} label={text[3]} required>
                  <Input size="large"  id={`${text[4]?.slice(0,20)}4`} placeholder={text[4]} />
                </MyFormItem>
                <MyFormItem name="lastName"  id={`${text[5]?.slice(0,20)}5`} label={text[5]} required>
                  <Input size="large"  id={`${text[6]?.slice(0,20)}6`} placeholder={text[6]} />
                </MyFormItem>

                <MyFormItem name="promouns" id={`${text[7]?.slice(0,20)}7`} label={text[7]} required>
                  <Input size="large"  id={`${text[8]?.slice(0,20)}8`}  placeholder={text[8]} />
                </MyFormItem>

                {/* </MyFormItemGroup> */}

                <MyFormItem
                  id={`${text[9]?.slice(0,20)}9`}
                  name={'email'}
                  label={text[9]}
                  rules={[
                    {
                      type: "email",
                      message: "The input is not valid E-mail!",
                    },
                    {
                      required: true,
                      message: "Please enter your E-mail!",
                    },
                  ]}
                >
                  <Input size="large" id={`${text[10]?.slice(0,20)}10`} placeholder={text[10]} />
                </MyFormItem>

                <MyFormItem name="job" id={`${text[11]?.slice(0,20)}11`} label={text[11]} required>
                  <Input size="large"  id={`${text[12]?.slice(0,20)}12`} placeholder={text[12]} />
                </MyFormItem>

                <MyFormItem name="company"  id={`${text[13]?.slice(0,20)}13`} label={text[13]} required>
                  <Input size="large"  id={`${text[14]?.slice(0,20)}14`} placeholder={text[14]} />
                </MyFormItem>

                <MyFormItem name="follow"  id={`${text[15]?.slice(0,20)}15`} label={text[15]} required>
                  <Select
                    id={`${text[16]?.slice(0,20)}16`} 
                    placeholder={text[16]}
                    size="large"
                    options={[
                      { value: 'Consultant', label: 'Consultant' },
                      { value: 'HR Senior Leader', label: 'HR Senior Leader' },
                      { value: 'HR Mid-Career Leader', label: 'HR Mid-Career Leader' },
                      { value: 'HR Practitioner', label: 'HR Practitioner' },
                      { value: 'HR Tech Vendor', label: 'HR Tech Vendor' },
                      { value: 'Other', label: 'Other' },
                    ]}
                  />
                </MyFormItem>

                <MyFormItem name="located"  id={`${text[17]?.slice(0,20)}17`} label={text[17]} required>
                  <Select
                    showSearch
                    optionFilterProp="children"
                    placeholder={'Select country'}
                    size="large"
                    filterOption={filterOption}
                    options={CONTACT_COUNTRIES.map(e => { return {value: e, label: e}})}
                  />
                </MyFormItem>

                <MyFormItem
                  name="interest"
                  id={`${text[18]?.slice(0,20)}18`}
                  label={text[18]}
                  className={Style["container-textarea"]}
                  // style={{ gridColumn: "1 / 3" }}
                  required
                >
                  <TextArea rows={4} id={`${text[19]?.slice(0,20)}19`} placeholder={text[19]} className={Style["input-textarea"]} />
                </MyFormItem>
                <p className={Style["text-textarea"]} id={`${text[20]?.slice(0,20)}20`}>{text[20]}</p>
              </div>
            </MyFormItemGroup>

            <Button type="primary" htmlType="submit" className={Style["button-send-message"]} loading={loading} id={`${text[21]?.slice(0,20)}21`}>{text[21]}</Button>
          </Form>
        </div>
        <div className={Style["container-message-contact"]}>
          <div className={Style["container-1-message-contact"]}>
            <div className={Style["container-message-contact-img-email"]}></div>
            <h3 className={Style["container-message-contact-h3"]} id={`${text[22]?.slice(0,20)}22`}>{text[22]}</h3>
            <p className={Style["container-message-contact-p"]} id={`${text[23]?.slice(0,20)}23`}>{text[23]}</p>
            <strong className={Style["container-message-contact-strong"]} id={`${text[24]?.slice(0,20)}24`}>{text[24]}</strong>
          </div>
        </div>
        <div className={Style["container-end-background"]}></div>
      </div>
      <Modal
        width={"480px"}
        footer={null}
        open={openModal}
        onCancel={() => {
          setOpenModal(false)
          form.resetFields()
        }}
      >
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',padding:'20px',flexDirection:'column'}}>
          <h2 style={{textAlign:'center',marginBottom:'15px'}}>Thank you for getting in touch!</h2>
          <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
          <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px', textAlign:'center'}}>We&apos;re excited to connect with you. One of our team members will reach out to you shortly. Have a fantastic day!</p>
        </div>
      </Modal>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/contact"], true);

  return {
      props: {
        parrafContact: response.data.parraf
      }
  }
};

export default Community;
