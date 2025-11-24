import axios from "axios";

const API = axios.create({
  baseURL: 
});

// ------------------ Create Short Link ------------------
export const createShortLink = async (url: string, code?: string) => {
  const res = await API.post("api/links", { url, code });
  return res.data;
};

// ------------------ Get All Links ------------------
export const getAllLinks = async () => {
  const res = await API.get("api/links");
  return res.data;
};

export const deleteLink = async (code: string) => {
  const res = await API.delete(`api/links/${code}`);
  return res.data;
};
export default API;
