### **Context**

A **trading order** is an instruction given by a trader to either **buy** or **sell** a financial asset under specific conditions. Orders can be categorized based on their execution type:

- **Market Orders**
- **Limit Orders**
- **Stop Orders**

These orders are commonly used in stock markets, cryptocurrency exchanges, and forex trading. The `trade_order` model represents these orders and their attributes in a database.

### **Frontend**

1. pages:
    - /trades: On load, make a GET request to /trade_orders and display current trades
    - /trades/new: Prompt for the trade parameters and make a POST request to the /trade_orders
2. **Local Setup**:
    - Angular.
    - PrimeNG.

### **Validations for Order Price**

Suppose the current prices for the trading pairs are as follows:

- **BTCUSD**: `100150.4`
- **EURUSD**: `1.035`
- **ETHUSD**: `3310`
1. **Limit Orders**:
    - If the order is a **buy** limit order, the price must be **lower than the current market price** of the pair.
    - If the order is a **sell** limit order, the price must be **higher than the current market price** of the pair.
2. **Market Orders**:
    - No price validation is needed, as market orders are executed at the current market price.
3. **Stop Orders**:
    - If the order is a **buy** stop order, the price must be **higher than the current market price** of the pair.
    - If the order is a **sell** stop order, the price must be **lower than the current market price** of the pair.
4. **Additional Validations**:
    - Ensure the `amount` is greater than `0`.
    - Validate that the `pair` exists in the current market prices (`BTCUSD`, `EURUSD`, `ETHUSD`).
    - Reject orders with an invalid `type` or `side`.

### **Evaluation Criteria**

- Adherence to requirements and instructions.
- Code quality and organization.
- Correct implementation of validations.
- Efficient handling of database operations.
- Error handling and API responses.
