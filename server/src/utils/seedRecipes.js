import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Recipe from '../models/Recipe.js';

dotenv.config();

const sampleRecipes = [
  {
    title: 'Classic Bengali Ledikeni',
    description:
      'A beloved traditional Bengali sweet made from fresh chhena and khoya, rolled into oblong spheres, fried until deep golden, and soaked in fragrant cardamom-rose sugar syrup.',
    imageUrl:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Indian',
    category: 'Dessert',
    preparationTime: 25,
    cookingTime: 30,
    servings: 6,
    ingredients: [
      { name: 'Fresh Chhena (paneer)', quantity: '250', unit: 'g' },
      { name: 'Khoya (mawa), grated', quantity: '100', unit: 'g' },
      { name: 'All-purpose flour (maida)', quantity: '3', unit: 'tbsp' },
      { name: 'Baking powder', quantity: '1/4', unit: 'tsp' },
      { name: 'Green cardamom powder', quantity: '1/2', unit: 'tsp' },
      { name: 'Sugar', quantity: '1.5', unit: 'cups' },
      { name: 'Water', quantity: '1.5', unit: 'cups' },
      { name: 'Rose water', quantity: '1', unit: 'tsp' },
      { name: 'Ghee or neutral oil for frying', quantity: '2', unit: 'cups' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Combine sugar, water, and crushed cardamom pods in a wide saucepan. Simmer for 8–10 minutes until slightly sticky, then stir in rose water and keep warm.',
      },
      {
        step: 2,
        description:
          'Knead the fresh chhena with the heel of your palm for 6–8 minutes until completely smooth and grain-free.',
      },
      {
        step: 3,
        description:
          'Add grated khoya, all-purpose flour, baking powder, and cardamom powder. Knead gently into a soft, crack-free dough.',
      },
      {
        step: 4,
        description:
          'Divide the dough into 12 equal portions and roll each into a smooth oval or cylindrical shape.',
      },
      {
        step: 5,
        description:
          'Heat ghee over low-medium flame. Fry the shaped dough balls slowly, gently swirling the oil so they brown evenly to a rich reddish-brown.',
      },
      {
        step: 6,
        description:
          'Drain and immediately transfer the hot ledikeni into the warm sugar syrup. Let them soak for at least 2 hours before serving.',
      },
    ],
  },
  {
    title: 'Creamy Tuscan Garlic Butter Salmon',
    description:
      'Pan-seared salmon fillets nestled in a velvety garlic parmesan cream sauce with sun-dried tomatoes and baby spinach. Ready in under 30 minutes for an effortless weeknight dinner.',
    imageUrl:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Italian',
    category: 'Dinner',
    preparationTime: 10,
    cookingTime: 18,
    servings: 4,
    ingredients: [
      { name: 'Salmon fillets', quantity: '4', unit: 'pieces' },
      { name: 'Unsalted butter', quantity: '2', unit: 'tbsp' },
      { name: 'Garlic cloves, minced', quantity: '4', unit: 'cloves' },
      { name: 'Heavy cream', quantity: '1', unit: 'cup' },
      { name: 'Sun-dried tomatoes, sliced', quantity: '1/2', unit: 'cup' },
      { name: 'Fresh baby spinach', quantity: '2', unit: 'cups' },
      { name: 'Parmesan cheese, grated', quantity: '1/3', unit: 'cup' },
      { name: 'Salt and black pepper', quantity: '1', unit: 'tsp' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Pat salmon fillets dry and season generously with salt and freshly cracked black pepper.',
      },
      {
        step: 2,
        description:
          'Melt butter in a large skillet over medium-high heat. Sear salmon skin-side up for 4 minutes, flip, and cook 3 minutes more. Transfer to a plate.',
      },
      {
        step: 3,
        description:
          'In the same skillet, saute minced garlic for 30 seconds until fragrant, then stir in sun-dried tomatoes.',
      },
      {
        step: 4,
        description:
          'Pour in heavy cream and bring to a gentle simmer. Stir in grated parmesan until smooth.',
      },
      {
        step: 5,
        description:
          'Fold in baby spinach until wilted, return salmon to the pan, spoon sauce over top, and serve warm.',
      },
    ],
  },
  {
    title: 'Smoky Roasted Tomato & Basil Soup',
    description:
      'Vine-ripened tomatoes, shallots, and garlic roasted until caramelized and blended with fresh basil into a comforting, silky soup.',
    imageUrl:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Mediterranean',
    category: 'Soup',
    preparationTime: 15,
    cookingTime: 40,
    servings: 4,
    ingredients: [
      { name: 'Roma tomatoes, halved', quantity: '1', unit: 'kg' },
      { name: 'Yellow onion, quartered', quantity: '1', unit: 'large' },
      { name: 'Garlic cloves, unpeeled', quantity: '5', unit: 'cloves' },
      { name: 'Extra-virgin olive oil', quantity: '3', unit: 'tbsp' },
      { name: 'Vegetable broth', quantity: '2', unit: 'cups' },
      { name: 'Fresh basil leaves', quantity: '1/2', unit: 'cup' },
      { name: 'Sea salt', quantity: '1', unit: 'tsp' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Preheat oven to 200°C (400°F). Toss tomatoes, onion, and garlic with olive oil and salt on a baking sheet.',
      },
      {
        step: 2,
        description:
          'Roast for 35 minutes until tomatoes are blistered and edges are lightly charred.',
      },
      {
        step: 3,
        description:
          'Squeeze roasted garlic out of its skins into a blender along with tomatoes, onion, basil, and warm broth.',
      },
      {
        step: 4,
        description:
          'Blend until velvety smooth, adjust seasoning, and serve with crusty sourdough toast.',
      },
    ],
  },
  {
    title: 'Crispy Masala Dosa with Coconut Chutney',
    description:
      'Golden, paper-thin fermented rice and lentil crepes filled with spiced potato masala, served alongside cool coconut chutney.',
    imageUrl:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Indian',
    category: 'Breakfast',
    preparationTime: 20,
    cookingTime: 20,
    servings: 4,
    ingredients: [
      { name: 'Dosa batter (fermented)', quantity: '3', unit: 'cups' },
      { name: 'Boiled potatoes, mashed roughly', quantity: '4', unit: 'medium' },
      { name: 'Onion, thinly sliced', quantity: '1', unit: 'large' },
      { name: 'Mustard seeds', quantity: '1', unit: 'tsp' },
      { name: 'Turmeric powder', quantity: '1/2', unit: 'tsp' },
      { name: 'Curry leaves', quantity: '10', unit: 'leaves' },
      { name: 'Ghee', quantity: '3', unit: 'tbsp' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Heat 1 tbsp oil in a pan, crackle mustard seeds and curry leaves, then saute sliced onions until soft.',
      },
      {
        step: 2,
        description:
          'Stir in turmeric and salt, add mashed potatoes with a splash of water, and mash lightly into a moist filling.',
      },
      {
        step: 3,
        description:
          'Heat a cast-iron tawa, pour a ladle of batter in the center, and spread outward in thin concentric circles.',
      },
      {
        step: 4,
        description:
          'Drizzle ghee around the edges. Once crisp and golden, place potato filling in the center, fold, and serve hot.',
      },
    ],
  },
  {
    title: 'Matcha Berry Chia Parfait',
    description:
      'Layered antioxidant-rich chia pudding infused with ceremonial matcha, creamy Greek yogurt, and fresh seasonal berries.',
    imageUrl:
      'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Japanese',
    category: 'Breakfast',
    preparationTime: 10,
    cookingTime: 0,
    servings: 2,
    ingredients: [
      { name: 'Chia seeds', quantity: '4', unit: 'tbsp' },
      { name: 'Almond milk', quantity: '1', unit: 'cup' },
      { name: 'Matcha green tea powder', quantity: '1', unit: 'tsp' },
      { name: 'Maple syrup', quantity: '1.5', unit: 'tbsp' },
      { name: 'Greek yogurt', quantity: '1/2', unit: 'cup' },
      { name: 'Mixed fresh berries', quantity: '1', unit: 'cup' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Whisk matcha powder with a splash of warm almond milk until smooth, then mix in the remaining milk and maple syrup.',
      },
      {
        step: 2,
        description:
          'Stir in chia seeds, cover, and refrigerate for at least 2 hours or overnight until thick.',
      },
      {
        step: 3,
        description:
          'Layer matcha chia pudding with Greek yogurt and fresh berries in serving glasses and enjoy chilled.',
      },
    ],
  },
  {
    title: 'Street-Style Chicken Tacos Al Pastor',
    description:
      'Juicy marinated chicken thighs charred with smoky achiote and pineapple, tucked into warm corn tortillas with cilantro and lime.',
    imageUrl:
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80',
    cloudinaryPublicId: '',
    cuisine: 'Mexican',
    category: 'Lunch',
    preparationTime: 20,
    cookingTime: 15,
    servings: 4,
    ingredients: [
      { name: 'Boneless chicken thighs', quantity: '600', unit: 'g' },
      { name: 'Pineapple chunks', quantity: '1', unit: 'cup' },
      { name: 'Chipotle peppers in adobo', quantity: '2', unit: 'tbsp' },
      { name: 'Corn tortillas', quantity: '8', unit: 'pieces' },
      { name: 'Red onion, finely diced', quantity: '1/2', unit: 'cup' },
      { name: 'Fresh cilantro, chopped', quantity: '1/3', unit: 'cup' },
      { name: 'Lime wedges', quantity: '2', unit: 'limes' },
    ],
    instructions: [
      {
        step: 1,
        description:
          'Toss sliced chicken thighs with chipotle adobo, lime juice, cumin, and salt. Marinate for 15 minutes.',
      },
      {
        step: 2,
        description:
          'Sear chicken and pineapple chunks in a hot cast-iron skillet for 6–8 minutes until caramelized at the edges.',
      },
      {
        step: 3,
        description:
          'Warm corn tortillas on a dry skillet, fill with chicken and pineapple, and top with red onion, cilantro, and fresh lime.',
      },
    ],
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Recipe.deleteMany({});
    const inserted = await Recipe.insertMany(sampleRecipes);
    console.log(`Seeded ${inserted.length} recipes successfully.`);
  } catch (error) {
    console.error('Error seeding recipes:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();

