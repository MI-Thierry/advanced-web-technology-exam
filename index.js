const express = require('express');
const db = require("./config/db");
const Employee = require("./models/models");

const app = express();
db.sync();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
    const employees = await Employee.findAll();
    return res.render("dashboard", {employee: undefined , employees});
});

app.get("/:employeeCode", async (req, res) => {
    const { employeeCode } = req.params;
    const employee = await Employee.findByPk(employeeCode);
    const employees = await Employee.findAll();
    return res.render("dashboard", { employee, employees});
});

app.get("/:employeeCode/delete", async(req, res) => {
    const { employeeCode } = req.params;
    await Employee.destroy({where: {employeeCode: employeeCode}});
    res.redirect(`/`);
})

app.post("/", async (req, res) => {
    const { employeeCode, firstName, lastName, gender, dateOfBirth, email, phone, department, position, salary, hiredDate, address, action, search 
    } = req.body;
    try {
        if (action === "save"){
            const employee = await Employee.create({
                employeeCode, firstName, lastName, gender, dateOfBirth, email, phone, department, position, salary, hiredDate, address
            });
            res.redirect(`/${employee.employeeCode}`);
        } else if (action === "update"){
            await Employee.update({
                firstName, lastName, gender, dateOfBirth, email, phone, department, position, salary, hiredDate, address
            }, {
                where: {employeeCode: employeeCode}
            });
            res.redirect(`/${employeeCode}`);
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).send("Failed to add the employee please try again");
    }
})

app.listen(4000, () => {
    console.log("The server is running on http://localhost:4000");
})