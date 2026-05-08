import React from "react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { TextField, Button, Autocomplete } from "@mui/material";
import { batch, sessionTime } from "../../../../utils/portalStatic";
import { Send } from "@mui/icons-material";
const SendClassLink = () => {
  const initialState = {
    url: "",
    batch: "",
    session: "",
  };

  const validationSchema = Yup.object({
    url: Yup.string().required("Class URL is required"),
    batch: Yup.string().required("Batch is required"),
    session: Yup.string().required("Session is required"),
  });

  const submitHandler = async (values) => {
    console.log(values);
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
                  <h4>Send class Link URL</h4>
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
                  <TextField
                    type="text"
                    name="url"
                    label="Paste URL"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.url && Boolean(errors.url)}
                    helperText={touched.url && errors.url}
                  />
                </div>
                <div className="col-12 d-flex justify-content-end py-3">
                  <Button type="submit" variant="contained" endIcon={<Send />}>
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

export default SendClassLink;
