import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import defineUserModel from "./user.js";
import defineProfileModel from "./profile.js";
import defineTaskModel from "./task.js";
// import { defineContractModel } from './contract.js';

const models = {
  User: defineUserModel(sequelize, DataTypes),
  Profile: defineProfileModel(sequelize, DataTypes),
  Task: defineTaskModel(sequelize, DataTypes),
  // Contract: defineContractModel(sequelize),
};

// Association logic
Object.entries(models).forEach(([modelName, modelDef]) => {
  if ("associate" in modelDef) {
    console.log("🔗 Associating", modelName);
    modelDef.associate(models);
  }
});

export { models, sequelize };
