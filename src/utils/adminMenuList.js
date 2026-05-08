import UploadFileIcon from "@mui/icons-material/UploadFile";
import AddLinkIcon from "@mui/icons-material/AddLink";
import AddAlertIcon from "@mui/icons-material/AddAlert";
import ReceiptIcon from "@mui/icons-material/Receipt";
import GroupIcon from "@mui/icons-material/Group";
import EditIcon from "@mui/icons-material/Edit";

export const adminMenuList = [
  { title: "upload leacture", icon: <UploadFileIcon />, to: "/video/upload" },
  { title: "send class link", icon: <AddLinkIcon />, to: "/link/send" },
  {
    title: "add notification",
    icon: <AddAlertIcon />,
    to: "/notification/add",
  },
  { title: "collect fee", icon: <ReceiptIcon />, to: "/fee/collect" },
  { title: "students list", icon: <GroupIcon />, to: "/student/list" },
  { title: "update user", icon: <EditIcon />, to: "/user/update" },
];
