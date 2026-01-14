import api from "./api";

export const getAdminStats = async () => {
  const res = await api.get("/admin/stats");
  return res.data;
};

export const getEmployees = async () => {
  const res = await api.get("/admin/employees");
  return res.data;
};

export const getLocations = async () => {
  const res = await api.get("/admin/locations");
  return res.data;
};

export const getLeaves = async () => {
  const res = await api.get("/admin/leaves");
  return res.data;
};

export const approveLeave = async (id) => {
  const res = await api.post(`/admin/leaves/${id}/approve`);
  return res.data;
};
