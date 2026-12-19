import api from "./api";

export const buyStock = async (symbol, companyName, quantity) => {
  const response = await api.post("/orders/buy", {
    symbol,
    companyName,
    quantity: Number(quantity),
  });

  return response.data;
};

export const sellStock = async (symbol, companyName, quantity) => {
  const response = await api.post("/orders/sell", {
    symbol,
    companyName,
    quantity: Number(quantity),
  });

  return response.data;
};

export const placeStopLoss = async ({
  symbol,
  companyName,
  quantity,
  orderType,
  triggerPrice,
}) => {
  const response = await api.post("/orders/stop-loss", {
    symbol,
    companyName,
    quantity: Number(quantity),
    orderType,
    triggerPrice: Number(triggerPrice),
  });

  return response.data;
};

export const cancelOrder = async (orderId) => {
  const response = await api.delete(`/orders/${orderId}`);
  return response.data;
};

export const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export const getHoldings = async () => {
  const response = await api.get("/holdings");
  return response.data;
};
