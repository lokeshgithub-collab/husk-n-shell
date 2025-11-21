const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json({ success: true, message: "Login successful!" });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});
const fs = require("fs");

app.post("/contact", (req, res) => {
    const data = req.body;

    const filePath = "./messages.json";

    let messages = [];
    if (fs.existsSync(filePath)) {
        messages = JSON.parse(fs.readFileSync(filePath));
    }

    messages.push({
        name: data.name,
        email: data.email,
        message: data.message,
        date: new Date().toLocaleString()
    });

    // Save updated list
    fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));

    res.json({ message: "Message sent successfully!" });
});

app.get("/api/cart", (req, res) => {
  fs.readFile("./cart.json", "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Unable to load cart" });
    res.json(JSON.parse(data));
  });
});

app.post("/api/cart", (req, res) => {
  const cart = req.body;

  fs.writeFile("./cart.json", JSON.stringify(cart, null, 2), (err) => {
    if (err) return res.status(500).json({ error: "Unable to save cart" });
    res.json({ message: "Cart saved successfully" });
  });
});

app.get("/api/orders", (req, res) => {
  fs.readFile("./orders.json", "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Cannot load orders" });
    res.json(JSON.parse(data));
  });
});


app.post("/api/orders", (req, res) => {
  const newOrder = req.body;

  fs.readFile("./orders.json", "utf8", (err, data) => {
    let orders = [];

    if (!err && data) {
      orders = JSON.parse(data);
    }

    orders.push(newOrder);

    fs.writeFile("./orders.json", JSON.stringify(orders, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Cannot save order" });
      res.json({ message: "Order placed successfully!" });
    });
  });
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});