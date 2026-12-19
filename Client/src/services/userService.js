import api from "./api";

export const getUserProfile = async () => {
  const response = await api.get("/user");
  return response.data;
};

export const addFunds = async (amount) => {
  const response = await api.post("/user/add-funds", { amount: Number(amount) });
  return response.data;
};

export const getTransactions = async () => {
  const response = await api.get("/user/transactions");
  return response.data;
};
