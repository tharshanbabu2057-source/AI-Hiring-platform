const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM("candidate", "recruiter", "admin"),
    defaultValue: "candidate",
  },

  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },

  otp: {
    type: DataTypes.STRING,
  },

  otpExpiry: {
    type: DataTypes.DATE,
  },
});

module.exports = User;
