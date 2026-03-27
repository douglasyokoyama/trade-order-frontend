export const environment = {
  production: false,
  apis: {
    default: 'http://localhost:3000',
    trade_orders: 'http://localhost:3000',
    trade_orders_key: import.meta.env.NG_APP_TRADE_ORDERS_KEY ?? '',
  }
};
