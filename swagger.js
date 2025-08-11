// swagger.js
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Your API Title',
      version: '1.0.0',
      description: 'A brief description of your API',
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
    ],
  },
  // This path tells Swagger to look in the 'controllers' folder for all .js files.
  // This is the correct path based on your file structure.
  apis: ['./controllers/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;