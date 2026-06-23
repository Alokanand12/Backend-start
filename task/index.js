const express = require("express");
const app = express();

app.use(express.json());


let products = [];



app.post("/add-product", (req, res) => {
  const { frame, rate, sell } = req.body;

  const product = {
    frame,
    rate,
    sell
  };

  products.push(product);

  res.json({
    message: "Data Added Successfully",
    data: product
  });
});


app.get("/products", (req, res) => {
  res.json(products);
});


app.get("/count", (req, res) => {
  res.json({
    totalProducts: products.length
  });
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});