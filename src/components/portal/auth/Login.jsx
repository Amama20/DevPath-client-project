import React, { useState } from "react";
import "./login.css";
import logo from "../../../assets/dev-logo.png";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Divider,
  Box,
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
import apis from "../../../utils/apis";
import httpAction from "../../../utils/httpAction";
const Login = () => {
  const [show, setShow] = useState(false);

  const initialState = {
    email: "",
    password: "",
  };
  const validatonSchema = Yup.object({
    email: Yup.string().email().required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const submitHadler = async (values) => {
    const data = {
      url: apis().login,
      method: "POST",
      body: { ...values },
    };
    const result = await httpAction(data);
    console.log(result)
  };

  return (
    <div className="login_page">
      <div className="login_main">
        <Formik
          initialValues={initialState}
          validationSchema={validatonSchema}
          onSubmit={submitHadler}
        >
          {({ handleBlur, handleChange, values, errors, touched }) => (
            <Form>
              <div className="container-fluid">
                <div className="row g-3">
                  <div className="col-12 login_header">
                    {/* <IoIosLogIn /> */}
                    <div className="login_logo">
                      <img src={logo} />
                    </div>
                    <p>welcome back</p>
                    <span>Login to access your portal</span>
                  </div>
                  <div className="col-12">
                    <TextField
                      type="email"
                      label="Enter your Email"
                      name="email"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.email}
                      error={touched.email && Boolean(errors.email)}
                      helperText={touched.email && errors.email}
                      variant="standard"
                    />
                  </div>
                  <div className="col-12 ">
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
                      label="Enter your password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.password}
                      error={touched.password && Boolean(errors.password)}
                      helperText={touched.password && errors.password}
                      variant="standard"
                    />
                  </div>
                  <div className="col-12 ">
                    <Button
                      size="large"
                      variant="contained"
                      fullWidth
                      endIcon={<ArrowForward />}
                      type="submit"
                    >
                      Login
                    </Button>
                  </div>
                  <div className="col-12">
                    <Divider>OR</Divider>
                  </div>
                  <div className="col-12 login_bottom ">
                    <Button
                      size="large"
                      fullWidth
                      variant="outlined"
                      endIcon={<WhatsApp />}
                      color="success"
                      onClick={whatsappLink2}
                    >
                      Contact Us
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

export default Login;
