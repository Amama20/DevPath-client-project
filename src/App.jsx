import { Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import Layout from "./components/layout/Layout";
import Services from "./components/services/Services";
import Portfolio from "./components/portfoli/Portfolio";
import Contact from "./components/contact/Contact";
import Blog from "./components/blog/Blog";
import SingleBlog from "./components/blog/SigleBlog";
import useAnalytics from "./hooks/useAnalytics";
import AddProject from "./components/admin/projetcs/AddProject";

// portal
import Login from "./components/portal/auth/Login";
import Register from "./components/portal/auth/Register";
import Portal from "./components/portal/Portal";

// admin pages
import Sidebar from "./components/portal/admin/layout/Sidebar";
import UpdateUser from "./components/portal/admin/pages/UpdateUser";
import StudentList from "./components/portal/admin/pages/StudentList";
import SendClassLink from "./components/portal/admin/pages/SendClassLink";
import UploadVideo from "./components/portal/admin/pages/UploadVideo";
const App = () => {
  useAnalytics();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/detail" element={<SingleBlog />} />
        <Route path="/project/add" element={<AddProject />} />
      </Route>

      <Route path="/user/portal" element={<Portal />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Sidebar />}>
        <Route path="/user/update" element={<UpdateUser />} />
        <Route path="/student/list" element={<StudentList />} />
        <Route path="/link/send" element={<SendClassLink />} />
        <Route path="/video/upload" element={<UploadVideo />} />
      </Route>
    </Routes>
  );
};

export default App;
