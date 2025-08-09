import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { models, sequelize } from './models/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './utils/logger.js';
import apiRoutes from "./routes/index.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());


// Inject models into req object (optional pattern)
app.use((req, res, next) => {
  req.models = models;
  next();
});



// await models.User.drop();

app.use(errorHandler);
app.use("/api", apiRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    logger.info('✅ DB connection successful');

    await sequelize.sync({ alter: true });
    logger.info('📦 Models synced');
  } catch (err) {
    logger.error('❌ DB connection failed: ' + err.message);
  }
})();


app.listen(PORT, () => {
  logger.info(`🚀 Server running on http://localhost:${PORT}`);
}
);
