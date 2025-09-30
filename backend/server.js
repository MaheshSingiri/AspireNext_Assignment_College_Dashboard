const express = require("express");
const cors = require("cors");
const { initializeDB } = require("./database/db");

const collegesRouter = require("./routes/colleges");
const reviewsRouter = require("./routes/reviews");
const favoritesRouter = require("./routes/favorites");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const startServer = async () => {
  await initializeDB();

  app.use("/colleges", collegesRouter);
  app.use("/reviews", reviewsRouter);
  app.use("/favorites", favoritesRouter);

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

startServer();
