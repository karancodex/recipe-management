import ApiError from './ApiError.js';

const parseJsonField = (value, fieldName) => {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      throw new ApiError(400, `Invalid JSON format for ${fieldName}.`);
    }
  }
  return [];
};

export const parseAndValidateRecipeBody = (body) => {
  const title = body.title?.trim();
  const description = body.description?.trim();
  const cuisine = body.cuisine?.trim();
  const category = body.category?.trim();
  const preparationTime = Number(body.preparationTime);
  const cookingTime = Number(body.cookingTime);
  const servings = Number(body.servings);

  if (!title || title.length < 3) {
    throw new ApiError(400, 'Recipe title must be at least 3 characters.');
  }
  if (!description || description.length < 10) {
    throw new ApiError(400, 'Recipe description must be at least 10 characters.');
  }
  if (!cuisine) {
    throw new ApiError(400, 'Cuisine is required.');
  }
  if (!category) {
    throw new ApiError(400, 'Category is required.');
  }
  if (Number.isNaN(preparationTime) || preparationTime < 0) {
    throw new ApiError(400, 'Preparation time must be a valid non-negative number.');
  }
  if (Number.isNaN(cookingTime) || cookingTime < 0) {
    throw new ApiError(400, 'Cooking time must be a valid non-negative number.');
  }
  if (Number.isNaN(servings) || servings < 1) {
    throw new ApiError(400, 'Servings must be at least 1.');
  }

  const rawIngredients = parseJsonField(body.ingredients, 'ingredients');
  if (!Array.isArray(rawIngredients) || rawIngredients.length === 0) {
    throw new ApiError(400, 'At least one ingredient is required.');
  }

  const ingredients = rawIngredients.map((item, index) => {
    const name = item?.name?.trim();
    const quantity = item?.quantity?.toString().trim();
    const unit = item?.unit ? item.unit.toString().trim() : '';

    if (!name || !quantity) {
      throw new ApiError(400, `Ingredient #${index + 1} must include both name and quantity.`);
    }
    return { name, quantity, unit };
  });

  const rawInstructions = parseJsonField(body.instructions, 'instructions');
  if (!Array.isArray(rawInstructions) || rawInstructions.length === 0) {
    throw new ApiError(400, 'At least one cooking instruction is required.');
  }

  const instructions = rawInstructions.map((item, index) => {
    const stepDesc =
      typeof item === 'string' ? item.trim() : item?.description?.trim();
    if (!stepDesc) {
      throw new ApiError(400, `Instruction step #${index + 1} cannot be empty.`);
    }
    return {
      step: index + 1,
      description: stepDesc,
    };
  });

  return {
    title,
    description,
    cuisine,
    category,
    preparationTime,
    cookingTime,
    servings,
    ingredients,
    instructions,
  };
};

