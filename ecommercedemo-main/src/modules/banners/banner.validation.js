import Joi from "joi";

// Validation for creating a banner
export const createBannerValidation = Joi.object({
  Image: Joi.string().required(),
  title1: Joi.string().required(),
  title2: Joi.string(),
  subTitle1: Joi.string(),
  btn: Joi.string(),
  category: Joi.string(),
  topBanner: Joi.boolean().default(false),
  promotionalBanner: Joi.boolean().default(false),
  isActive: Joi.boolean().default(true),
  order: Joi.number().default(0),
});

// Validation for updating a banner (all fields optional, but at least one required)
export const updateBannerValidation = Joi.object({
  id: Joi.string(),
  Image: Joi.string(),
  title1: Joi.string(),
  title2: Joi.string(),
  subTitle1: Joi.string(),
  btn: Joi.string(),
  category: Joi.string(),
  topBanner: Joi.boolean().default(false),
  promotionalBanner: Joi.boolean().default(false),
  isActive: Joi.boolean(),
  order: Joi.number(),
}).min(1);

// Validation for deleting a banner (by id)
export const deleteBannerValidation = Joi.object({
  id: Joi.string().hex().length(24).required(),
});