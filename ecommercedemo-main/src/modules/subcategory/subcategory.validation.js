import Joi from "joi";

const objectId = Joi.string().hex().length(24);

const addSubCategoryValidation = Joi.object({
  name: Joi.string().required().min(2).trim(),
  slug: Joi.string().lowercase(),
  category: Joi.string().required(),
});

const updateSubCategoryValidation = Joi.object({
  name: Joi.string().min(2).trim(),
  slug: Joi.string().lowercase(),
  category: Joi.string().optional(),
  // Do NOT allow 'id' in body, it should come from params
});

const deleteSubCategoryValidation = Joi.object({
  id: objectId.required(),
});

export {
  addSubCategoryValidation,
  updateSubCategoryValidation,
  deleteSubCategoryValidation,
};