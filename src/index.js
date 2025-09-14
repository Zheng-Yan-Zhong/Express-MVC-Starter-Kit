const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const app = express(); //Express Instance
app.use(cors());
app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log("The server is running.");
});
