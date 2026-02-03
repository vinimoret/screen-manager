const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database.js");

class Media extends Model {}

Media.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    imageName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    imagePath: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Media",
    tableName: "media",
    timestamps: true,
  }
);

module.exports = Media;
