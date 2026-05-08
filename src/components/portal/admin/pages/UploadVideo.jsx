import React, { useRef } from "react";
import "./uploadVideo.css";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { batch, sessionTime } from "../../../../utils/portalStatic";
import { Form, Formik } from "formik";
import {
  TextField,
  Button,
  Autocomplete,
  LinearProgress,
  Box,
} from "@mui/material";
import * as Yup from "yup";
const UploadVideo = () => {
  const initialState = {
    video: "",
    batch: "",
    session: "",
    title: "",
    videoName: {},
  };
  const validationSchema = Yup.object({
    video: Yup.string().required("File is required"),
    batch: Yup.string().required("Batch is required"),
    session: Yup.string().required("Session is required"),
    title: Yup.string().required("Video title is required"),
    videoName: Yup.object().optional(),
  });

  const submitHandler = async (values) => {
    console.log(values);
  };

  const fileRef = useRef();

  const fileClick = () => {
    fileRef.current.click();
  };

  const fileChnage = (e, setFieldValue) => {
    setFieldValue("video", e.target.files[0]);
    setFieldValue("videoName", e.target.files[0]);
    console.log(e.target.files[0]);
  };

  return (
    <div className="admin_page">
      <Formik
        initialValues={initialState}
        onSubmit={submitHandler}
        validationSchema={validationSchema}
      >
        {({
          handleBlur,
          handleChange,
          values,
          errors,
          touched,
          setFieldValue,
        }) => (
          <Form>
            <div className="container-fluid">
              <div className="row g-3">
                <div className="col-12">
                  <h4>Upload video leacture</h4>
                </div>
                <div className="col-12">
                  <TextField
                    type="text"
                    name="title"
                    label="Video title"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.title && Boolean(errors.title)}
                    helperText={touched.title && errors.title}
                  />
                </div>
                <div className="col-md-6">
                  <Autocomplete
                    options={batch}
                    onChange={(e, value) => setFieldValue("batch", value)}
                    value={values.batch}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        onBlur={handleBlur}
                        error={touched.batch && Boolean(errors.batch)}
                        helperText={touched.batch && errors.batch}
                        name="batch"
                        label="Select batch"
                      />
                    )}
                  />
                </div>
                <div className="col-md-6">
                  <Autocomplete
                    value={values.session}
                    onChange={(e, value) => setFieldValue("session", value)}
                    options={sessionTime}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        name="session"
                        label="Select session"
                        onBlur={handleBlur}
                        error={touched.session && Boolean(errors.session)}
                        helperText={touched.session && errors.session}
                      />
                    )}
                  />
                </div>
                <div className="col-12">
                  <input
                    onChange={(e) => fileChnage(e, setFieldValue)}
                    accept="video/*"
                    type="file"
                    style={{ display: "none" }}
                    ref={fileRef}
                  />
                  <div onClick={fileClick} className="video_uploader">
                    <CloudUploadIcon />
                    <span>Select Upload Video File</span>
                  </div>
                  {touched.video && errors.video && (
                    <span
                      style={{
                        fontSize: "14px",
                        padding: "0.2rem 0.6rem",
                        display: "inline-block",
                      }}
                      className={errors.video ? "text-danger" : ""}
                    >
                      {errors.video}
                    </span>
                  )}
                </div>
                <span className="col-6">{values.videoName?.name}</span>
                {values.videoName?.name && (
                  <span style={{ textAlign: "right" }} className="col-6">
                    {(values.videoName?.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                )}
                <div className="col-12">
                  <Box>
                    <LinearProgress />
                  </Box>
                </div>
                <div className="col-12 d-flex justify-content-end py-3">
                  <Button type="submit" variant="contained">
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default UploadVideo;
