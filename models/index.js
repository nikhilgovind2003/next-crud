import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';
import { defineUserModel } from './user.js';
import { defineTaskModel } from './task.js';

const User = defineUserModel(sequelize, DataTypes);
const Task = defineTaskModel(sequelize, DataTypes);

// Associations
User.hasMany(Task);
Task.belongsTo(User);

export const models = {
  sequelize,
  User,
  Task,
};
