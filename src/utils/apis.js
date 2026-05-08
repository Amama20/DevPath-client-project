const apis = () => {
  const local = `http://localhost:5000/`;
  const list = {
    registerUser: `${local}user/register`,
    getAllUsers: `${local}user/list`,
    updateUser: `${local}user/update`,
    addPayment: `${local}payment/add`,
    getSingleUser: `${local}user/single`,
    login: `${local}user/login`,
    getVideos: `${local}video/list`,
    getSigleVideo: `${local}video/single`,
  };
  return list;
};

export default apis;
