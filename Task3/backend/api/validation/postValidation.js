import Joi from 'joi';

const postValidation = {
  create: {
    body: Joi.object({
      title: Joi.string().min(3).max(200).required(),
      body: Joi.string().min(10).max(2000).required(),
      userId: Joi.number().integer().min(1).required()
    })
  },

  update: {
    params: Joi.object({
      id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    }),
    body: Joi.object({
      title: Joi.string().min(3).max(200).optional(),
      body: Joi.string().min(10).max(2000).optional()
    }).min(1)
  },

  getById: {
    params: Joi.object({
      id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    })
  },

  delete: {
    params: Joi.object({
      id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    })
  }
};

export { postValidation };