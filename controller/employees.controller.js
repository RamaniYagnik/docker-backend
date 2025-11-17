const employeeSchema = require("../models/employees.model");

const employeesController = {

    async addEmployee(req, res) {
        try {
            const { name, email, phone, profession } = req.body;
            const newEmployee = new employeeSchema({ name, email, phone, profession });
            await newEmployee.save();
            res.status(201).json({ message: "Employee added successfully", employee: newEmployee });
        } catch (error) {
            console.error("Error adding employee:", error);
            res.status(500).json({ message: "Internal server error", error: error.message });
        }
    },
    async getEmployees(req, res) {
        try {
            const employees = await employeeSchema.find();
            res.status(200).json(employees);
        } catch (error) {
            console.error("Error fetching employees:", error);
            res.status(500).json({ message: "Internal server error", error: error.message });
        }
    }

}

module.exports = employeesController;