import React, { useState } from "react";
import "./sidebar.css";
import { adminMenuList } from "../../../../utils/adminMenuList";
import {Outlet} from 'react-router-dom'
import {
  Avatar,
  Drawer,
  IconButton,
  List,
  ListItem,
  Box,
  ListItemIcon,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import useGeneralHooks from "../../../../hooks/useGeneralHooks";
const Sidebar = () => {
  const { navigate } = useGeneralHooks();
  const [isOpen, setIsOpen] = useState(false);
  const menuClickHandler = (value) => {
    setIsOpen(value);
  };
  const pageNavigateHandler = (link) => {
    navigate(link);
  };

  return (
    <div>
      <div className="admin_header">
        <IconButton onClick={() => menuClickHandler(true)}>
          <MenuIcon sx={{ color: "white" }} />
        </IconButton>
        <Avatar sx={{ width: 32, height: 32 }} />
      </div>
      <Drawer open={isOpen} onClose={() => menuClickHandler(false)}>
        <Box onClick={()=>menuClickHandler(false)} sx={{ width: 250, paddingTop: "2rem" }} role="presentation">
          <List>
            {adminMenuList.map((item, index) => {
              return (
                <ListItem
                  onClick={() => pageNavigateHandler(item?.to)}
                  disablePadding
                  key={index}
                >
                  <ListItemButton>
                    <ListItemIcon>{item?.icon}</ListItemIcon>
                    <ListItemText
                      sx={{ textTransform: "capitalize" }}
                      primary={item?.title}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Drawer>
      <Outlet/>
    </div>
  );
};

export default Sidebar;
