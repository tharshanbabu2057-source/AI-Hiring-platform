const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Job = sequelize.define("Job", {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },

  company: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  skills: {
    type: DataTypes.TEXT
  },

  salary: {
    type: DataTypes.STRING
  },

  location: {
    type: DataTypes.STRING
  },

  deadline: {
    type: DataTypes.DATE
  },

  status: {
    type: DataTypes.ENUM("open", "closed"),
    defaultValue: "open"
  }
});

module.exports = Job;