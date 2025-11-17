const employeesController = require("../controller/employees.controller");
const validate = require("../middleware/validate");
const employeeValidation = require("../validation/employees.validaiton");
const express = require("express");

const router = express.Router();

router.post("/add",validate(employeeValidation), employeesController.addEmployee);
router.get("/all", employeesController.getEmployees);

module.exports = router;