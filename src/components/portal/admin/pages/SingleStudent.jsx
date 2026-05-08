import { useState } from "react";
import CustomModal from "../../../common/CustomModal";
import {
  Avatar,
  IconButton,
  Switch,
  TextField,
  Tooltip,
  Button,
  CircularProgress,
} from "@mui/material";
import { Edit } from "@mui/icons-material";
import { FaEye } from "react-icons/fa";
import PaymentsIcon from "@mui/icons-material/Payments";
import * as Yup from "yup";
import { Form, Formik } from "formik";
import useGeneralHooks from "../../../../hooks/useGeneralHooks";
import apis from "../../../../utils/apis";
import httpAction from "../../../../utils/httpAction";
import toast from "react-hot-toast";
const SingleStudent = ({ item }) => {
  const [openFeeModel, setOpenFeeModel] = useState(false);
  const { navigate, loading, setLoading } = useGeneralHooks();
  const initiState = {
    amount: "",
    title: "",
  };
  const validationSchema = Yup.object({
    amount: Yup.number()
      .min(1250, "fee should be more then 1250 ")
      .required("Fee is required"),
    title: Yup.string().required("Title is required"),
  });
  const submitHandler = async (values) => {
    const data = {
      url: apis().addPayment + "?id=" + item?._id,
      method: "POST",
      body: { ...values },
    };
    const result = await httpAction(data);
    if (result?.status) {
      toast.success(result?.message);
      setOpenFeeModel(false);
    }
  };

  const navigateToUpdateUser = (id) => {
    navigate("/user/update?id=" + id);
  };

  return (
    <tr>
      <CustomModal
        show={openFeeModel}
        onClose={() => setOpenFeeModel(false)}
        title="Submit Fee"
      >
        <Formik
          initialValues={initiState}
          onSubmit={submitHandler}
          validationSchema={validationSchema}
        >
          {({ handleBlur, handleChange, errors, touched, values }) => (
            <Form>
              <div className="container-fluid">
                <div className="row g-3">
                  <div className="col-12"></div>
                  <div className="col-12">
                    <TextField
                      type="text"
                      name="amount"
                      label="Enter fee amount"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.amount}
                      error={touched.amount && Boolean(errors.amount)}
                      helperText={touched.amount && errors.amount}
                    />
                  </div>
                  <div className="col-12">
                    <TextField
                      type="text"
                      name="title"
                      label="Payment title"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.title}
                      error={touched.title && Boolean(errors.title)}
                      helperText={touched.title && errors.title}
                    />
                  </div>
                  <div className="col-12 d-flex justify-content-end py-3">
                    <Button
                      disabled={loading}
                      endIcon={
                        loading && (
                          <CircularProgress color="inherit" size={16} />
                        )
                      }
                      type="submit"
                      variant="contained"
                    >
                      Submit Fee
                    </Button>
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </CustomModal>
      <td>
        <Avatar src={item?.profile} />
      </td>
      <td className="captlize">{item?.name}</td>
      <td>{item?.mobile}</td>
      <td className="captlize">{item?.gender}</td>
      <td>
        <span className="chip green bg-green">{item?.sessionTime}</span>
      </td>
      <td>{item?.batch}</td>
      <td>{item?.monthlyFee}</td>
      <td className="gray">{new Date(item?.createdAt).toLocaleDateString()}</td>
      <td>
        <span className="chip bg-red red">{item?.currentMonthPending}</span>
      </td>
      <td>
        <Switch defaultChecked={item?.status !== "processing"} size="small" />
      </td>
      <td>
        <tr>
          <td>
            <Tooltip title="edit">
              <IconButton onClick={() => navigateToUpdateUser(item?._id)}>
                <Edit />
              </IconButton>
            </Tooltip>
          </td>
          <td>
            <Tooltip title="detail">
              <IconButton>
                <FaEye />
              </IconButton>
            </Tooltip>
          </td>
          <td>
            <Tooltip title="collect fee">
              <IconButton onClick={() => setOpenFeeModel(true)}>
                <PaymentsIcon />
              </IconButton>
            </Tooltip>
          </td>
        </tr>
      </td>
    </tr>
  );
};

export default SingleStudent;
