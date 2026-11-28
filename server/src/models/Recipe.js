import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Ingredient name is required'],
      trim: true,
      maxlength: [120, 'Ingredient name cannot exceed 120 characters'],
    },
    quantity: {
      type: String,
      required: [true, 'Ingredient quantity is required'],
      trim: true,
      maxlength: [40, 'Quantity cannot exceed 40 characters'],
    },
    unit: {
      type: String,
      trim: true,
      default: '',
      maxlength: [40, 'Unit cannot exceed 40 characters'],
    },
  },
  { _id: false }
);

const instructionSchema = new mongoose.Schema(
  {
    step: {
      type: Number,
      required: [true, 'Step number is required'],
      min: [1, 'Step number must be at least 1'],
    },
    description: {
      type: String,
      required: [true, 'Instruction description is required'],
      trim: true,
      maxlength: [1000, 'Instruction step cannot exceed 1000 characters'],
    },
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    description: {
      type: String,
      required: [true, 'Recipe description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [1500, 'Description cannot exceed 1500 characters'],
    },
    imageUrl: {
      type: String,
      required: [true, 'Recipe image URL is required'],
      trim: true,
    },
    cloudinaryPublicId: {
      type: String,
      default: '',
      trim: true,
    },
    cuisine: {
      type: String,
      required: [true, 'Cuisine is required'],
      trim: true,
      maxlength: [60, 'Cuisine cannot exceed 60 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      maxlength: [60, 'Category cannot exceed 60 characters'],
    },
    preparationTime: {
      type: Number,
      required: [true, 'Preparation time is required'],
      min: [0, 'Preparation time cannot be negative'],
      max: [1440, 'Preparation time cannot exceed 1440 minutes'],
    },
    cookingTime: {
      type: Number,
      required: [true, 'Cooking time is required'],
      min: [0, 'Cooking time cannot be negative'],
      max: [1440, 'Cooking time cannot exceed 1440 minutes'],
    },
    servings: {
      type: Number,
      required: [true, 'Servings is required'],
      min: [1, 'Servings must be at least 1'],
      max: [100, 'Servings cannot exceed 100'],
    },
    ingredients: {
      type: [ingredientSchema],
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: 'At least one ingredient is required',
      },
    },
    instructions: {
      type: [instructionSchema],
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: 'At least one cooking instruction is required',
      },
    },
  },
  {
    timestamps: true,
  }
);

recipeSchema.index({ title: 'text', description: 'text' });

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;

