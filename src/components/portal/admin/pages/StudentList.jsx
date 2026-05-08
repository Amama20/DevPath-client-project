import React, { useEffect, useState } from "react";
import Table from "../../../common/Table";
import SingleStudent from "./SingleStudent";
import apis from "../../../../utils/apis";
import httpAction from "../../../../utils/httpAction";
const head = [
  "profile",
  "name",
  "mobile",
  "gender",
  "session",
  "batch",
  "monthly fee",
  "registration date",
  "Pending",
  "status",
  "action",
];

const StudentList = () => {
  const [users,setUsers] = useState([])
  useEffect(() => {
    const getUsers = async () => {
      const data = {
        url: apis().getAllUsers,
        method: "GET",
      };
      const result = await httpAction(data);
      console.log(result);
      if(result?.status){
        setUsers(result?.list)
      }
    };
    getUsers();
  }, []);
  return (
    <div>
      <div>
        <Table tableHead={head}>
         {users?.map((item,index)=> <SingleStudent  key={index} item={item}/>)}
        </Table>
      </div>
    </div>
  );
};

export default StudentList;
