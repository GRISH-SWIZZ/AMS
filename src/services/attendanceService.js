import api from "./api";

export const checkIn = async (data) => {
  const res = await api.post("/attendance/checkin", data);
  return res.data;
};

export const getMyDashboard = async () => {
  const res = await api.get("/attendance/my-dashboard");
  return res.data;
};
