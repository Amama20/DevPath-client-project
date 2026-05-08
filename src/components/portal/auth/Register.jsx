import React, { useRef, useState } from "react";
import "./register.css";
import logo from "../../../assets/dev-logo.png";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import httpAction from "../../../utils/httpAction";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Divider,
  Box,
  CircularProgress,
} from "@mui/material";
import {
  ArrowForward,
  Visibility,
  VisibilityOff,
  WhatsApp,
} from "@mui/icons-material";
import { Form, Formik } from "formik";
import { IoIosLogIn } from "react-icons/io";

import * as Yup from "yup";
import { whatsappLink2 } from "../../whatsapp/Whatsapp";
import Gender from "./Gender";
import apis from "../../../utils/apis";
import useGeneralHooks from "../../../hooks/useGeneralHooks";
import toast from "react-hot-toast";
const Register = () => {
  const fileRef = useRef();
  const [show, setShow] = useState(false);
  const { loading, setLoading } = useGeneralHooks();
  const initialState = {
    name: "",
    password: "",
    fatherName: "",
    city: "",
    gender: "female",
    mobile: "",
    invoice: "",
    preview: "",
    file: "",
  };
  const validatonSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    password: Yup.string().required("Password is required"),
    fatherName: Yup.string().required("Father name is required"),
    city: Yup.string().required("City name is required"),
    gender: Yup.string().required("Please select your gender"),
    mobile: Yup.string()
      .required("Mobile number is required")
      .matches(/^\d{11}$/, "Mobile number must be exactly 11 digits"),
    invoice: Yup.string().required("Invoice number is required"),
    preview: Yup.string().optional(),
    file: Yup.mixed().required("Profile is required"),
  });

  const submitHadler = async (values) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("fatherName", values.fatherName);
    formData.append("city", values.city);
    formData.append("mobile", values.mobile);
    formData.append("invoice", values.invoice);
    formData.append("image", values.file);
    formData.append("gender", values.gender);
    formData.append("password", values.password);

    const data = {
      url: apis().registerUser,
      method: "POST",
      formData: formData,
    };
    setLoading(true);
    const result = await httpAction(data);
    setLoading(false);
    if (result?.status) {
      toast.success(result?.message);
    }
  };

  const fileChange = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue("file", file);
      const url = URL.createObjectURL(file);
      setFieldValue("preview", url);
    }
  };

  const fileClick = () => {
    fileRef.current.click();
  };

  return (
    <div className="login_page">
      <div className="register_main">
        <Formik
          initialValues={initialState}
          validationSchema={validatonSchema}
          onSubmit={submitHadler}
        >
          {({
            handleBlur,
            handleChange,
            setFieldValue,
            values,
            errors,
            touched,
          }) => (
            <Form>
              <div className="container-fluid">
                <div className="row g-3">
                  <div className="col-12 login_header">
                    {/* <IoIosLogIn /> */}
                    <div className="login_logo">
                      <img src={logo} />
                    </div>
                    <p>welcome to DEVPATH</p>
                    <span>create a new account</span>
                  </div>
                  <div className="col-12 register_upload_container ">
                    <div
                      onClick={fileClick}
                      className="register_profile_uplaod"
                    >
                      {values.preview ? (
                        <img src={values.preview} />
                      ) : (
                        <AccountCircleIcon />
                      )}
                      <input
                        onChange={(e) => fileChange(e, setFieldValue)}
                        ref={fileRef}
                        style={{ display: "none" }}
                        type="file"
                        accept="image/jpg,image/png,image/jpeg"
                      />
                    </div>
                    <span
                      className={
                        touched.file && Boolean(errors.file)
                          ? "text-danger"
                          : ""
                      }
                    >
                      Upload Profile
                    </span>
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      label="Enter your name"
                      name="name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.name}
                      error={touched.name && Boolean(errors.name)}
                      helperText={touched.name && errors.name}
                      variant="standard"
                    />
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="fatherName"
                      label="Enter your father name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.fatherName && Boolean(errors.fatherName)}
                      helperText={touched.fatherName && errors.fatherName}
                      variant="standard"
                    />
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="mobile"
                      label="Your mobile number"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.mobile && Boolean(errors.mobile)}
                      helperText={touched.mobile && errors.mobile}
                      variant="standard"
                    />
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="city"
                      label="Your City name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.city && Boolean(errors.city)}
                      helperText={touched.city && errors.city}
                      variant="standard"
                    />
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="invoice"
                      label="Enter Invoice number"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.invoice && Boolean(errors.invoice)}
                      helperText={touched.invoice && errors.invoice}
                      variant="standard"
                    />
                  </div>
                  <div className="col-md-6 ">
                    <TextField
                      type={show ? "text" : "password"}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShow(!show)}
                              edge="end"
                            >
                              {show ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      name="password"
                      label="Create new password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.password}
                      error={touched.password && Boolean(errors.password)}
                      helperText={touched.password && errors.password}
                      variant="standard"
                    />
                  </div>
                  <div className="col-12">
                    <Gender setFieldValue={setFieldValue} />
                  </div>

                  <div className="col-12 register_divider">
                    <Divider>OR</Divider>
                  </div>
                  <div className="col-6 login_bottom ">
                    <Button
                      size="large"
                      fullWidth
                      variant="outlined"
                      // endIcon={<WhatsApp />}
                      color="success"
                      onClick={whatsappLink2}
                    >
                      Contact Us
                    </Button>
                  </div>
                  <div className="col-6 ">
                    <Button
                      disabled={loading}
                      size="large"
                      variant="contained"
                      fullWidth
                      endIcon={
                        loading ? (
                          <CircularProgress size={16} />
                        ) : (
                          <ArrowForward />
                        )
                      }
                      type="submit"
                    >
                      register
                    </Button>
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
