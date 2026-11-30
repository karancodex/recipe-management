import mongoose from 'mongoose';
import Recipe from '../models/Recipe.js';
import ApiError from '../utils/ApiError.js';
import { parseAndValidateRecipeBody } from '../utils/validateRecipePayload.js';
import { uploadImageBuffer, deleteCloudinaryImage } from '../services/cloudinaryService.js';

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getRecipes = async (req, res, next) => {
  try {
    const { search, category, cuisine } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const pattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ title: pattern }, { description: pattern }];
    }

    if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
      filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, 'i');
    }

    if (cuisine && cuisine.trim() && cuisine.trim().toLowerCase() !== 'all') {
      filter.cuisine = new RegExp(`^${escapeRegex(cuisine.trim())}$`, 'i');
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 6));
    const skip = (page - 1) * limit;

    const [recipes, total] = await Promise.all([
      Recipe.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Recipe.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: 'Recipes fetched successfully',
      data: recipes,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getRecipeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, 'Invalid recipe ID format.');
    }

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found.');
    }

    res.status(200).json({
      success: true,
      message: 'Recipe fetched successfully',
      data: recipe,
    });
  } catch (error) {
    next(error);
  }
};

export const createRecipe = async (req, res, next) => {
  let uploadedPublicId = '';

  try {
    const validatedData = parseAndValidateRecipeBody(req.body);

    if (!req.file) {
      throw new ApiError(400, 'Recipe image is required.');
    }

    const { imageUrl, cloudinaryPublicId } = await uploadImageBuffer(req.file.buffer);
    uploadedPublicId = cloudinaryPublicId;

    const recipe = await Recipe.create({
      ...validatedData,
      imageUrl,
      cloudinaryPublicId,
    });

    res.status(201).json({
      success: true,
      message: 'Recipe created successfully',
      data: recipe,
    });
  } catch (error) {
    if (uploadedPublicId) {
      await deleteCloudinaryImage(uploadedPublicId);
    }
    next(error);
  }
};

export const updateRecipe = async (req, res, next) => {
  let newlyUploadedPublicId = '';

  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, 'Invalid recipe ID format.');
    }

    const existingRecipe = await Recipe.findById(id);
    if (!existingRecipe) {
      throw new ApiError(404, 'Recipe not found.');
    }

    const validatedData = parseAndValidateRecipeBody(req.body);
    let imageUrl = existingRecipe.imageUrl;
    let cloudinaryPublicId = existingRecipe.cloudinaryPublicId;

    if (req.file) {
      const uploadResult = await uploadImageBuffer(req.file.buffer);
      imageUrl = uploadResult.imageUrl;
      cloudinaryPublicId = uploadResult.cloudinaryPublicId;
      newlyUploadedPublicId = uploadResult.cloudinaryPublicId;
    }

    const oldPublicId = existingRecipe.cloudinaryPublicId;

    existingRecipe.set({
      ...validatedData,
      imageUrl,
      cloudinaryPublicId,
    });

    const updatedRecipe = await existingRecipe.save();

    if (req.file && oldPublicId) {
      await deleteCloudinaryImage(oldPublicId);
    }

    res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      data: updatedRecipe,
    });
  } catch (error) {
    if (newlyUploadedPublicId) {
      await deleteCloudinaryImage(newlyUploadedPublicId);
    }
    next(error);
  }
};

export const deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, 'Invalid recipe ID format.');
    }

    const recipe = await Recipe.findByIdAndDelete(id);
    if (!recipe) {
      throw new ApiError(404, 'Recipe not found.');
    }

    if (recipe.cloudinaryPublicId) {
      await deleteCloudinaryImage(recipe.cloudinaryPublicId);
    }

    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
      data: { id: recipe._id },
    });
  } catch (error) {
    next(error);
  }
};

