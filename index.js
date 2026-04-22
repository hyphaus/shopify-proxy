const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/shopify", async (req, res) => {
  const { shop, token, endpoint } = req.query;

  if (!shop || !token || !endpoint) {
    return res.status(400).json({ error: "Missing shop, token, or endpoint" });
  }

  try {
    const url = `https://${shop}/admin/api/2024-01/${endpoint}`;
    const response = await fetch(url, {
      headers: {
        "X-Shopify-Access-Token": token,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => res.send("Shopify Proxy is running ✅"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
