import React, { useState, useEffect, useRef } from "react";
import { Upload } from "antd";
import ImgCrop from "antd-img-crop";

import { CustomButton } from "../../../components";

import Style from "./index.module.css";

function getBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

const ImageUpload = ({
  className,
  value,
  aspect=1/1,
  onChange,
  type = "classic",
}) => {
  const [fileList, setFileList] = useState([]);
  const [src, setSrc] = useState("");
  const [urlStatic, setUrlStatic] = useState("");
  const containerRef = useRef(null)

  const imageUpload:any = async ({ file, onSuccess }) => {
    const fileBlob = new Blob([file], { type: file.type });

    setUrlStatic(URL.createObjectURL(fileBlob));
    const base64FormatFile:any = await getBase64(file);
    onChange(base64FormatFile);
    setSrc(base64FormatFile);
    onSuccess("ok");
  };

  const handleChange = ({ fileList }) => {
    setFileList(fileList);
  };

  const removeFile = () => {};

  useEffect(() => {
    setSrc(value);
    setUrlStatic(value);
    return () => {};
  }, [value]);

  return (
    <div
      className={Style[className]}
      style={src ? { backgroundImage: `url("${src}")` } : {}}
      ref={containerRef}
    >
      <ImgCrop aspect={aspect}>
        <Upload
          customRequest={imageUpload}
          // listType="image-upload-control"
          fileList={fileList}
          maxCount={1}
          onChange={handleChange}
          onRemove={removeFile}
        >
          {type === "classic" ? (
            <CustomButton
              text="Upload image"
              size="md"
              type="primary outlined"
            />
          ) : type === "blog-style" ? (
            <>
              {urlStatic === "" ? (
                <div
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className={Style["icon-image-upload"]}></div>
                  <p style={{ fontSize: "16px", textAlign: "center" }}>
                    Upload image
                  </p>
                </div>
              ) : (
                <img
                  style={{
                    height: `auto`,
                    width: `${(containerRef.current ? (containerRef.current.clientHeight * 0.85) : 90) * aspect}px`,
                    borderRadius: "10px",
                  }}
                  alt="img-profile"
                  src={urlStatic}
                />
              )}
            </>
          ) : (
            <CustomButton
              text="Upload image"
              size="md"
              type="primary outlined"
            />
          )}
        </Upload>
      </ImgCrop>
    </div>
  );
};

export default ImageUpload;