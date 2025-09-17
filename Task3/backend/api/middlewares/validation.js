import Joi from 'joi';
import createError from 'http-errors';

const validate = (schema) => {
  return (req, res, next) => {
    const validationOptions = {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: true
    };

    const toValidate = {};
    if (schema.body) toValidate.body = req.body;
    if (schema.params) toValidate.params = req.params;
    if (schema.query) toValidate.query = req.query;

    const { error, value } = Joi.object(schema).validate(toValidate, validationOptions);

    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return next(createError(400, errorMessage));
    }

    // Replace req values with validated values
    if (value.body) req.body = value.body;
    if (value.params) req.params = value.params;
    if (value.query) req.query = value.query;

    next();
  };
};

export { validate };