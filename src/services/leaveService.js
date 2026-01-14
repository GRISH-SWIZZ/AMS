import api from "./api";

export const applyLeave = async (data) => {
  const res = await api.post("/leave/apply", data);
  return res.data;
};
