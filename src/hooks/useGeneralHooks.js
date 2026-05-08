import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const useGeneralHooks = () => {
  const ui = useSelector((state) => state.ui);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return {
    ui,
    dispatch,
    navigate,
    loading,
    setLoading,
  };
};

export default useGeneralHooks;
