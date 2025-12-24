import Joi from "joi";

const addBrandValidation = Joi.object({
  name: Joi.string().required().trim(),
  Image: Joi.string().required()
});

const updateBrandValidation = Joi.object({
  name: Joi.string().required().trim(),
  id: Joi.string().hex().length(24).required(),
  Image: Joi.string()
});

const deleteBrandValidation = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

export { addBrandValidation, updateBrandValidation, deleteBrandValidation };
