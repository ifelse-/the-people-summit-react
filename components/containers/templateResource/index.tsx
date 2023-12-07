import React, { useContext, useState, useEffect } from "react";
import Image from "next/image";
import moment from "moment";

import { Button, Form, FormItemProps, Input, Modal } from "antd";
import { Context } from '../../../context';

import ResourceCard from "../resourceCard";

import Style from "./index.module.css";

const TemplateResource = ({ file }: any) => {
  const [openModal, setOpenModal] = useState(false)
  const [colorText, setColorText] = useState('white')
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm();
  const MyFormItemContext = React.createContext<(string | number)[]>([]);

  const { downloadFilePostEmail, files, getAllFilePost } = useContext( Context );

  const { allFilePosts } = files;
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
    downloadFilePostEmail({...value.user,id:file.id, callback: () => {
      setOpenModal(true)
      setLoading(false)
    }});
  };

  useEffect(() => {
    if(allFilePosts.length === 0){
      getAllFilePost();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])


  const getContrast = (color:string) => {

      const hexColor = color.charAt(0) === '#' ? color.substring(1) : color;
      const r = parseInt(hexColor.substring(0, 2), 16);
      const g = parseInt(hexColor.substring(2, 4), 16);
      const b = parseInt(hexColor.substring(4, 6), 16);
    

      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
      return luminance > 0.5 ? 'black' : 'white';
  }

  useEffect(() => {
      if(file.color){
        setColorText(getContrast(file.color))  
      }
  }, [file,getContrast])

  const filterResources = (data) => {
    let arrayOrderTime = data.sort((a, b) => {
      let aTime = moment(a.startDate, "YYYYMMDDHHmm").format("YYYYMMDDHHmm");
      let bTime = moment(b.startDate, "YYYYMMDDHHmm").format("YYYYMMDDHHmm");

      return Number(bTime) - Number(aTime);
    });

    let newDataResources = []

    arrayOrderTime?.filter((resource,index) => {
      return resource?.status === "published" && resource.statusRequest === "accepted" && arrayOrderTime.indexOf(resource) === index && resource.id !== file.id;
    }).map((y,index)=>{
      if(index < 4){
        newDataResources = [...newDataResources, y]
      }
    });

    return newDataResources
  };

  return (<>
    <div className={Style["container-first-segment-r"]}>
        <div className={Style["container-background-color-r"]} style={{background: file.color}}></div>
        <div className={Style["container-background-r"]}></div>
        <div className={Style["container-distribution-resourcers"]}>
          <div className={Style["container-left-first-segment-r"]}>
            <div className={Style["container-text-re"]}>
            <h3 className={(colorText === 'white') ? Style["color-white"] : Style["color-black"]} style={{fontSize:'50px',lineHeight:'50px'}}>{file.name}</h3>
              <div style={{marginTop:'40px'}} className={(colorText === 'white') ? Style["color-white2"] : Style["color-black2"]} dangerouslySetInnerHTML={{ __html: file.description }}></div>
              <p className={Style["parraf-text-end"]}>Fill out the form below to download this resource</p>
            </div>
          </div>
          <div className={Style["container-left-second-segment-r"]}>
              <div className={Style["container-image-ebook"]}>
                <div className={Style["container-ebook-container"]}>
                  <Image fill={true} src={file?.image2} alt={file?.altText} />
                  <div className={Style["container-gradient"]}></div>
                  {/* <p className={Style["button-text-ebook-img"]}>(Ebook - PDF file Demo)</p> */}
                  {/* <div className={Style["button-explore"]}>Explore</div> */}
                </div>
              </div>
          </div>
        </div>
    </div>
    <div className={Style["container-form-send-email"]}>
      <div className={Style["container-form-send-download"]}>
        <Form name="form_item_path" layout="vertical" onFinish={onFinish} form={form}>
          <MyFormItemGroup prefix={["user"]}>
            <div className={Style["container-inputs-contact"]}>
              {/* <MyFormItemGroup prefix={["name"]}> */}
              <MyFormItem name="firstName" label="First Name" required>
                <Input size="large" placeholder="Your name" />
              </MyFormItem>
              <MyFormItem name="lastName" label="Last Name" required>
                <Input size="large" placeholder="Your last name" />
              </MyFormItem>

              <MyFormItem name="preferedPronouns" label="Preferred Pronouns" required>
                <Input size="large" placeholder="Preferred Pronouns" />
              </MyFormItem>

              {/* </MyFormItemGroup> */}

              <MyFormItem
                name="email"
                label="Email"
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
                <Input size="large" placeholder="you@example.com" />
              </MyFormItem>

              <MyFormItem name="jobTitle" label="Job title" required>
                <Input size="large" placeholder="Job title" />
              </MyFormItem>

              <MyFormItem name="company" label="Company name" required>
                <Input size="large" placeholder="Company name" />
              </MyFormItem>

            </div>
          </MyFormItemGroup>

          <Button type="primary" loading={loading} htmlType="submit" className={Style["button-send-message"]}>
            Download
          </Button>
        </Form>
      </div>
    </div>
    <div className={Style["resource-2"]}>
      <div className={Style["resource_container"]}>
        <div className={Style["search-results-container"]}>
          <div className={Style["container-father"]}>
            <div className={Style['container-quit-center']}>
                <div className={Style['container-text-tranding']}>
                    <h1>Other Resources to Download</h1>
                    <div></div>
                </div>
            </div>
            <div className={Style["resource-list"]}>
              {filterResources(allFilePosts).map((file: any, index) => (
                <ResourceCard key={index} data={file} />
              ))}
            </div>
          </div>
        </div>
      </div>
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
        <h2 style={{textAlign:'center',marginBottom:'15px'}}>Congratulations! 🎉</h2>
        <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
        {/* <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px'}}> </p> */}
        <div style={{marginTop:'15px',width:'70%',height:'auto',padding:'10px',background:'#F0F0F0',borderRadius:'10px',textAlign:'center'}}>We&apos;ve sent you an email containing the download link for <b>{file.name}</b>. If you don&apos;t see the email in your inbox within the next few minutes, please check your spam folder. Thank you!.</div>
      </div>
    </Modal>
  </>);
};

export default TemplateResource;
