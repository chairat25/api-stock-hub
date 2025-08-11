const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const swaggerUi = require('swagger-ui-express');
const specs = require('./swagger'); // นำเข้าแค่ครั้งเดียว

const userController = require("./controllers/UserController");
const productController = require("./controllers/ProductController");
const saleController = require('./controllers/SaleController');

// Serve Swagger UI at the '/api-docs' endpoint
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use('/uploads', express.static('uploads'));

app.use("/user", userController);
app.use("/product", productController);
app.use('/api/sale', saleController);

app.listen(3001, () => {
    console.log('Server is running on port 3001');
    console.log('Swagger UI available at http://localhost:3001/api-docs');
});