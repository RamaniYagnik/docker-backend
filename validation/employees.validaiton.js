const Joi = require("joi");

const employeeValidation = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
  profession: Joi.string().required(),
});

module.exports = employeeValidation;