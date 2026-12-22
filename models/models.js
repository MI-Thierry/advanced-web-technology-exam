const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Employee = db.define("Employee", {
    employeeCode: { type: DataTypes.INTEGER, primaryKey: true },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING, allowNull: false },
    gender: { type: DataTypes.ENUM("Male", "Female"), allowNull: false },
    dateOfBirth: { type: DataTypes.DATEONLY, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: false, unique: true },
    department: { type: DataTypes.STRING, allowNull: false },
    position: { type: DataTypes.STRING, allowNull: false },
    salary: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    hiredDate: { type: DataTypes.DATEONLY, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
})

module.exports = Employee;