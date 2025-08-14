import express from "express";
import router from "./routes/productsRoutes.js";
const PORT = 3000;

const server = express();
server.use(express.json());
server.use("/product", router);

server.listen(PORT, () => {
  console.log(`Backend -> http://localhost:${PORT}`);
});
