import "./portal.css";
import { Divider, IconButton, Pagination, Button } from "@mui/material";
import { Gauge } from "@mui/x-charts/Gauge";
import useGeneralHooks from "../../hooks/useGeneralHooks";
import { RiStackLine } from "react-icons/ri";
import { FaRegCalendarAlt } from "react-icons/fa";
import { VscGoToEditingSession } from "react-icons/vsc";
import { FaRegClock } from "react-icons/fa6";
import ResponsiveAppBar from "./PortalHeader";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useEffect, useState } from "react";
import apis from "../../utils/apis";
import httpAction from "../../utils/httpAction";
import { ArrowForward } from "@mui/icons-material";
const Portal = () => {
  const { ui } = useGeneralHooks();

  const [user, setUser] = useState({});
  const [videos, setVideos] = useState([]);
  const [video, setVideo] = useState("");

  const userVideos = async () => {
    const data = {
      url: apis().getVideos,
    };
    const result = await httpAction(data);
    if (result?.status) {
      setVideos(result?.list);
    }
  };

  useEffect(() => {
    const getUser = async () => {
      const data = {
        url: apis().getSingleUser,
      };
      const result = await httpAction(data);
      if (result?.status) {
        setUser(result?.user);
      }
    };
    getUser();
    userVideos();
  }, []);

  const singleVideo = async (path) => {
    const data = {
      url: apis().getSigleVideo + "?path=" + path,
    };
    const result = await httpAction(data);
    if (result?.status) {
      const fixedUrl = result?.video.replace(/\\/g, "/");
      setVideo(fixedUrl);
    }
  };

  return (
    <div className="portal_main">
      <div className="portal_header">
        <ResponsiveAppBar profile={user?.profile} />
      </div>
      <div className="user_portal_main">
        <div className="container-fluid">
          <div className="row g-3">
            <div className="col-md-6 p-0">
              <div className="container-fluid">
                <div className="row g-3">
                  <div className="col-md-12 p-0 ">
                    <div className="portal_item">
                      <ItemHeader icon="💸" title="Payment Information" />
                      <div className="portal_items_item">
                        <div className="portal_payment_item">
                          <span>Monthly Fee</span>
                          <Divider />
                          <span>Rs.{user?.monthlyFee}</span>
                        </div>
                        <div className="portal_payment_item">
                          <span>Total Paid</span>
                          <Divider />
                          <span>Rs.{user?.totalFee - user?.pendingFee}</span>
                        </div>
                        <div className="portal_payment_item">
                          <span>Total Pending fee</span>
                          <Divider />
                          <span>Rs.{user?.pendingFee}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12 p-0">
                    <div className="portal_item">
                      <ItemHeader icon="📚" title="Course Information" />
                      <div className="portal_course_item">
                        <div className="portal_course_item_item">
                          <RiStackLine />
                          <span>Tech Stack</span>
                        </div>
                        <span>MERN Stack</span>
                      </div>
                      <div className="portal_course_item">
                        <div className="portal_course_item_item">
                          <FaRegCalendarAlt />
                          <span>Duration</span>
                        </div>
                        <span>{user?.courseDuration}</span>
                      </div>
                      <div className="portal_course_item">
                        <div className="portal_course_item_item">
                          <VscGoToEditingSession />
                          <span>Batch</span>
                        </div>
                        <span>{user?.batch}</span>
                      </div>
                      <div className="portal_course_item">
                        <div className="portal_course_item_item">
                          <FaRegClock />
                          <span>Session Time</span>
                        </div>
                        <span>{user?.sessionTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 p-0">
              <div className="container-fluid">
                <div className="row g-3">
                  <div className="col-md-12 p-0">
                    <div className="portal_item">
                      <ItemHeader title="Attendance" icon="📋" />
                      <div className="attendance_container">
                        <div>
                          <Gauge
                            height={100}
                            width={100}
                            value={
                              (user?.joinedClasses / user?.totalClasses) * 100
                            }
                          />
                        </div>
                        <div className="portal_attendance_info">
                          <div className="portal_addendance_item">
                            <span>Total Classes</span>
                            <span>{user?.totalClasses}</span>
                          </div>
                          <div className="portal_addendance_item">
                            <span>Present</span>
                            <span>{user?.joinedClasses}</span>
                          </div>
                          <div className="portal_addendance_item">
                            <span>Absent</span>
                            <span>
                              {user?.totalClasses - user?.joinedClasses}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12 p-0">
                    <div className="portal_item">
                      <ItemHeader icon="🔗" title="Join Class" />
                      <div className="">
                        <div className="attendance_header">
                          <span>Class Link</span>
                          <span>{new Date().toLocaleDateString()}</span>
                        </div>
                        <Button
                          endIcon={<ArrowForward />}
                          variant="contained"
                          fullWidth
                        >
                          join live class
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              {video && (
                <video width="100%" controls>
                  <source src={video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            <div className="col-md-6 p-0">
              <div className="portal_item">
                <ItemHeader icon="▶️" title="Lectures" />
                {videos?.map((item, index) => (
                  <div className="lectures_container">
                    <div className="single_video_box">
                      <div className="video_box_play">
                        <span className="video_date">
                          {new Date(item?.createdAt).toLocaleDateString()}
                        </span>
                        <IconButton onClick={() => singleVideo(item?.url)}>
                          <PlayArrowIcon fontSize="16px" />
                        </IconButton>
                      </div>
                      <span className="video_title">{item?.title}</span>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Pagination color="primary" count={10} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portal;
function ItemHeader({ icon, title }) {
  return (
    <div className="portal_item_header">
      <span className="portal_item_tag">{title}</span>
      <span className="portal_item_svg">{icon}</span>
    </div>
  );
}
