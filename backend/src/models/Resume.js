const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Resume = sequelize.define("Resume", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  filePath: {
    type: DataTypes.STRING,
    allowNull: false
  },

  resumeText: {
    type: DataTypes.TEXT("long")
  }
});

module.exports = Resume;