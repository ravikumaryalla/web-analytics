const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const server = express();

server.use(express.json());

server.listen(process.env.PORT || 3000, () => {
  console.log("server started");
});
