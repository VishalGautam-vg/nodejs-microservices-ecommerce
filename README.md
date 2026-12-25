# Node.js Microservices E-Commerce Application

A simple e-commerce backend application built using Node.js and Express.js, demonstrating Microservices Architecture through independent services and REST API communication.

## Project Overview

This project demonstrates how an e-commerce application can be divided into smaller, independent services instead of building everything inside a single application.

Each service handles a specific responsibility and communicates with other services through HTTP requests.

## Architecture

The application consists of three independent services:

1. **API Gateway** – Acts as the single entry point for client requests and forwards them to the appropriate service.
2. **Product Service** – Manages product information and provides product details.
3. **Order Service** – Handles order creation and communicates with the Product Service to retrieve product information and calculate the total price.

### Architecture Diagram

```text
                 Client
                   |
                   v
             API Gateway
              Port 4000
                   |
          +--------+--------+
          |                 |
          v                 v
    Product Service   Order Service
      Port 4001         Port 4002
                            |
                            |
                            v
                     Product Service
```

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST APIs
- HTTP Communication
- npm
- Git and GitHub

## Project Structure

```text
Microservices-project/
│
├── api-gateway/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── product-service/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── order-service/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Services and Ports

| Service         | Port | Responsibility             |
| --------------- | ---- | -------------------------- |
| API Gateway     | 4000 | Routes client requests     |
| Product Service | 4001 | Provides product details   |
| Order Service   | 4002 | Creates and manages orders |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/nodejs-microservices-ecommerce.git
```

### 2. Navigate to the project directory

```bash
cd nodejs-microservices-ecommerce
```

### 3. Install dependencies

Open separate terminals for each service.

For API Gateway:

```bash
cd api-gateway
npm install
```

For Product Service:

```bash
cd product-service
npm install
```

For Order Service:

```bash
cd order-service
npm install
```

### 4. Start the services

Run each service in a separate terminal.

Product Service:

```bash
cd product-service
node server.js
```

Order Service:

```bash
cd order-service
node server.js
```

API Gateway:

```bash
cd api-gateway
node server.js
```

## API Endpoints

| Method | Endpoint        | Description         |
| ------ | --------------- | ------------------- |
| GET    | `/products/:id` | Retrieve a product  |
| POST   | `/orders`       | Create an order     |
| GET    | `/orders`       | Retrieve all orders |

All client-facing API requests can be sent through the API Gateway at:

`http://localhost:4000`

## Example Order Request

**POST**

`http://localhost:4000/orders`

Request Body:

```json
{
  "productId": 1,
  "quantity": 2
}
```

## Key Concepts Demonstrated

- Microservices Architecture
- Service-to-Service Communication
- API Gateway Pattern
- RESTful APIs
- Asynchronous JavaScript using async/await
- Error Handling
- Independent Service Execution

## Current Limitations

- Product and order data are stored in memory.
- Data is lost when the respective service restarts.
- Authentication and authorization are not implemented.
- Services currently use fixed local URLs and ports.

## Future Improvements

- Integrate MongoDB for persistent data storage.
- Implement user authentication and authorization.
- Add centralized logging.
- Introduce Docker containerization.
- Implement service discovery and load balancing.

## Author

**Vishal Gautam**

Aspiring Software Developer | Java & Backend Development

GitHub: https://github.com/VishalGautam-vg
