import React from "react";
import "./updateUser.css";
import {
  TextField,
  Autocomplete,
  Button,
  Switch,
  Box,
  Divider,
  CircularProgress,
} from "@mui/material";
import { Form, Formik } from "formik";
import {
  sessionTime,
  batch,
  courseDurationList,
} from "../../../../utils/portalStatic";
import * as Yup from "yup";
import { Api, Save } from "@mui/icons-material";
import apis from "../../../../utils/apis";
import httpAction from "../../../../utils/httpAction";
import toast from "react-hot-toast";
import useGeneralHooks from "../../../../hooks/useGeneralHooks";
const UpdateUser = () => {
  const { loading, setLoading, navigate } = useGeneralHooks();

  const initialState = {
    batch: "",
    sessionTime: "",
    courseDuration: "",
    totalFee: null,
    monthlyFee: null,
  };

  const validationSchema = Yup.object({
    batch: Yup.string().required("Batch is required"),
    sessionTime: Yup.string().required("Session time is required"),
    courseDuration: Yup.string().required("Course duration is required"),
    totalFee: Yup.number()
      .min(1500, "Fee should be minimum Rs.1500")
      .required("Fee is required"),
    monthlyFee: Yup.number()
      .max(20000, "Fee should be max Rs.20000")
      .required("Monthly fee is required"),
  });

  const submitHandler = async (values) => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("id");
    const data = {
      url: apis().updateUser + "?id=" + id,
      method: "PUT",
      body: { ...values },
    };
    setLoading(true);
    const result = await httpAction(data);
    setLoading(false);
    if (result?.status) {
      toast.success(result?.message);
      navigate("/student/list");
    }
  };

  const selectDuration = (value, setFieldValue) => {
    setFieldValue("courseDuration", value);
  };

  return (
    <div className="admin_page">
      <Box>
        <Formik
          validationSchema={validationSchema}
          onSubmit={submitHandler}
          initialValues={initialState}
        >
          {({
            handleBlur,
            handleChange,
            values,
            setFieldValue,
            touched,
            errors,
          }) => (
            <Form>
              <div className="container-fluid">
                <div className="row g-3">
                  <div>
                    <h4 className="py-2">Update User Information</h4>
                  </div>
                  <div className="col-md-6">
                    <Autocomplete
                      onChange={(e, value) => setFieldValue("batch", value)}
                      options={batch}
                      value={values.batch}
                      renderInput={(params) => (
                        <TextField
                          label="Select batch"
                          {...params}
                          name="batch"
                          onBlur={handleBlur}
                          error={touched.batch && Boolean(errors.batch)}
                          helperText={touched.batch && errors.batch}
                        />
                      )}
                    />
                  </div>
                  <div className="col-md-6">
                    <Autocomplete
                      value={values.sessionTime}
                      options={sessionTime}
                      onChange={(e, value) =>
                        setFieldValue("sessionTime", value)
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select session time"
                          name="sessionTime"
                          onBlur={handleBlur}
                          error={
                            touched.sessionTime && Boolean(errors.sessionTime)
                          }
                          helperText={touched.sessionTime && errors.sessionTime}
                        />
                      )}
                    />
                  </div>

                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="monthlyFee"
                      label="Enter monthly fee"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.monthlyFee}
                      error={touched.monthlyFee && Boolean(errors.monthlyFee)}
                      helperText={touched.monthlyFee && errors.monthlyFee}
                    />
                  </div>
                  <div className="col-md-6">
                    <TextField
                      type="text"
                      name="totalFee"
                      value={values.totalFee}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      label="Enter total fee"
                      error={touched.totalFee && Boolean(errors.totalFee)}
                      helperText={touched.totalFee && errors.totalFee}
                    />
                  </div>
                  <span>Select course duration</span>
                  <div className="col-12">
                    {courseDurationList.map((item, index) => (
                      <Button
                        color="success"
                        onClick={() => selectDuration(item, setFieldValue)}
                        className="me-2"
                        key={index}
                        variant={
                          values.courseDuration === item
                            ? "contained"
                            : "outlined"
                        }
                      >
                        {item}
                      </Button>
                    ))}
                    {touched.courseDuration && errors.courseDuration && (
                      <span
                        style={{
                          fontSize: "14px",
                          padding: "0.4rem 0.8rem ",
                          display: "block",
                        }}
                        className="text-danger"
                      >
                        {errors.courseDuration}
                      </span>
                    )}
                  </div>
                  <div className="col-12 d-flex justify-content-end py-3">
                    <Button
                      disabled={loading}
                      type="submit"
                      variant="contained"
                      endIcon={
                        loading ? (
                          <CircularProgress size={16} color="inherit" />
                        ) : (
                          <Save />
                        )
                      }
                    >
                      save user
                    </Button>
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </Box>
    </div>
  );
};

export default UpdateUser;
