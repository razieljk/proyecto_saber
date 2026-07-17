import swaggerJSDoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Conecta Saberes",
      version: "1.0.0",
      description:
        "Documentación de la API del backend de Conecta Saberes (categorias, intercambios, mensajes, usuarios).",
    },
    servers: [
      {
        url: "http://localhost:4000",
        description: "Servidor local",
      },
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "jwt",
          description:
            "Token JWT guardado como cookie httpOnly al hacer login (/api/users/auth).",
        },
      },
      schemas: {
        Usuario: {
          type: "object",
          properties: {
            _id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d1" },
            nombre: { type: "string", example: "Edgar Benavides" },
            email: { type: "string", example: "edgar@example.com" },
            ubicacion: { type: "string", example: "Colombia" },
            avatarColor: { type: "string", example: "#00C9A7" },
            ensena: { type: "string", example: "idiomas" },
            aprende: { type: "string", example: "programación" },
            rating: { type: "number", example: 4.5 },
            sesiones: { type: "number", example: 10 },
          },
        },

        Categoria: {
          type: "object",
          properties: {
            _id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d2" },
            nombre: { type: "string", example: "Idiomas" },
            imagen: { type: "string", example: "/uploads/image-12345.png" },
            count: { type: "number", example: 5 },
          },
        },

        Intercambio: {
          type: "object",
          properties: {
            id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d3" },
            solicitante: {
              type: "string",
              example: "64f1a2b3c4d5e6f7a8b9c0d1",
            },
            receptor: {
              type: "string",
              example: "64f1a2b3c4d5e6f7a8b9c0d4",
            },
            tema: { type: "string", example: "Aprender inglés" },
            fechaPropuesta: { type: "string", format: "date-time" },
            estado: { type: "string", example: "pendiente" },
          },
        },
        Mensaje: {
          type: "object",
          properties: {
            _id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d2" },
            intercambio: {
              type: "string",
              example: "64f1a2b3c4d5e6f7a8b9c0d3",
            },
            emisor: {
              type: "string",
              example: "64f1a2b3c4d5e6f7a8b9c0d1",
            },
            contenido: { type: "string", example: "Hola, ¿cómo estás?" },
          },
        },
      },
    },
  },
  apis: [path.join(__dirname, "./routes/*.js").replace(/\\/g, "/")],
};

const swaggerSpec = swaggerJSDoc(options);
// console.log("Paths encontrados:", Object.keys(swaggerSpec.paths));
export default swaggerSpec;
