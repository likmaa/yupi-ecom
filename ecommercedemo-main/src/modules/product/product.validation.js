import Joi from "joi";
const objectId = Joi.string().hex().length(24);
const addProductValidation = Joi.object({
  title: Joi.string().required().trim().min(3),
  imgCover: Joi.string().optional(),
  images: Joi.array().items(Joi.string()).optional(),
  description: Joi.string().required().trim(),
  type: Joi.string().optional(),
  brand: Joi.string().optional(),
  category: Joi.string().required(),
  price: Joi.number().min(0).required(),
  new: Joi.boolean().default(false),
  sale: Joi.boolean().default(false),
  discount: Joi.number().min(0).default(0),
  variants: Joi.array().items(
    Joi.object({
      sku: Joi.string().optional(),
      size: Joi.string().optional(),
      color: Joi.string().optional(),
      image_id: Joi.number(),
      __typename: Joi.string().default("VariantType")
    })
  ).optional(),
  __typename: Joi.string().default("Product")
});

const getSpecificProductValidation = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const updateProductValidation = Joi.object({
  id: Joi.string(),
  title: Joi.string().trim().min(3).optional(),
  imgCover: Joi.string().optional(),
  images: Joi.array().items(Joi.string()).optional(),
  existingImages: Joi.array().items(Joi.string()).optional(),
  description: Joi.string().trim().optional(),
  type: Joi.string().optional(),
  brand: Joi.string().optional(),
  category: Joi.string().optional(),
  price: Joi.number().min(0).optional(),
  new: Joi.boolean().optional(),
  sale: Joi.boolean().optional(),
  discount: Joi.number().min(0).optional(),
  variants: Joi.array().items(
    Joi.object({
      sku: Joi.string().optional(),
      size: Joi.string().optional(),
      color: Joi.string().optional(),
      image_id: Joi.number().optional(),
      __typename: Joi.string().default("VariantType")
    })
  ).optional(),
  __typename: Joi.string().default("Product").optional()
});

const deleteProductValidation = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

export {
  addProductValidation,
  getSpecificProductValidation,
  updateProductValidation,
  deleteProductValidation,
};
