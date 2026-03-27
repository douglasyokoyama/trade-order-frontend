# FX Replay - Trade Order Frontend

A modern Angular application for managing financial trading orders (Market, Limit, and Stop orders) with specialized price validation logic.

## Features

- **Trade Dashboard**: View all current trade orders with real-time status indicators.
- **Order Creation**: Place new Market, Limit, or Stop orders with specific business validations.
- **Trade Details**: Inspect, update, or delete existing trade orders.
- **Modern Architecture**: Built with Angular Signals, standalone components, and the new `@if/@for` control flow.
- **UI Library**: Powered by PrimeNG and Tailwind CSS for a professional trading interface.

## Business Logic & Validations

The application enforces specific price validations based on the current market price of the trading pairs (**BTCUSD**: `100150.4`, **EURUSD**: `1.035`, **ETHUSD**: `3310`):

### 1. Limit Orders
- **Buy Limit**: Price must be **lower** than the current market price.
- **Sell Limit**: Price must be **higher** than the current market price.

### 2. Stop Orders
- **Buy Stop**: Price must be **higher** than the current market price.
- **Sell Stop**: Price must be **lower** than the current market price.

### 3. General Rules
- **Market Orders**: Executed at current market price (no price input required).
- **Amount**: Must always be greater than `0`.
- **Precision**: Amounts support up to 2 decimals; prices support up to 5 decimals.

## Technical Implementation

### Runtime Configuration (Build Once, Deploy Anywhere)
The app uses a `ConfigService` to fetch environment settings at runtime from `src/assets/config.json`. This allows the same build to point to different backends (Dev, Staging, Production) simply by swapping the JSON file on the server.

### API Interceptor
A centralized `HttpInterceptor` handles:
- Dynamic base URL prepending based on `HttpContext`.
- Authorization header injection (Bearer tokens).
- Global error handling (401 Unauthorized, 500 Server Errors).

## Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- Angular CLI (`npm install -g @angular/cli`)

### Installation
```bash
npm install
```

### Environment Setup
1. Create a `.env` file in the root for build-time secrets:
   ```env
   NG_APP_TRADE_ORDERS_KEY=your_key_here
   ```
2. Configure your local API endpoint in `src/assets/config.json`.

### Development Server
```bash
ng serve
```
Navigate to `http://localhost:4200/`.

### Build
```bash
ng build
```
The artifacts will be stored in the `dist/` directory.

## Testing

### Unit Tests
```bash
ng test
```
Tests are executed using **Vitest**.

### End-to-End
```bash
ng e2e
```

## Known Limitations & Pending Implementations

Due to the time-boxed nature of this technical assessment, the following features were not fully implemented:

- **Real-time Market Data**: Currently, the application uses static market prices (BTCUSD: 100150.4, etc.) for validation. In a production environment, these would be fetched via WebSockets or a high-frequency polling service.
- **Advanced State Management**: While Angular Signals are used for local state, a global state management solution (like NgRx or a specialized Signal Store) for caching trade history across sessions was not implemented.
- **Server-side Sorting & Pagination**: The current dashboard assumes a manageable number of trades. For larger datasets, server-side pagination and filtering would be required to maintain performance.
- **Comprehensive E2E Test Suite**: While the architecture supports it, only critical path unit tests are provided. Full End-to-End coverage using Playwright/Cypress is pending.
- **Order Modification (Edit)**: The UI allows for creation and viewing; however, the logic to update existing "Pending" Limit/Stop orders (PUT requests) is not fully wired to the backend.
- **Enhanced Error Recovery**: Global error handling is present in the interceptor, but specific "Retry" logic for failed trade submissions (due to network jitter) is not yet implemented.
```
