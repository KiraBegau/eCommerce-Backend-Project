// @ts-ignore
import swaggerJsdoc from "swagger-jsdoc";
// @ts-ignore
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

export function setupSwagger(app: Express) {
  const options = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "eCommerce API",
        version: "1.0.0",
        description: "API documentation for your eCommerce project",
      },
      servers: [
        {
          url: "http://localhost:3000",
          description: "Local Server",
        },
      ],
    },
    apis: ["./src/routes/*.ts"],
  };

  const swaggerSpec = swaggerJsdoc(options);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("📘 Swagger Docs available at http://localhost:3000/api-docs");
}
