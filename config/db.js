const sequelize = require("sequelize");

const db = new sequelize.Sequelize("employee_db", "root", "", {
    host: "localhost",
    dialect:"mysql",
    logging: false
});

module.exports = db;