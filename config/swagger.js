const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "EcoSphere API",
      version: "1.0.0",
      description: "API documentation for EcoSphere backend",
    },
    servers: [
      {
        url: "http://localhost:5000/api/vi"
      }
    ]
  },
  apis: ["./routes/*.js"]
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;