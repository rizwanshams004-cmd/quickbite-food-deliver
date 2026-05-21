import { PRODUCTS } from '../data/products';

const mealSearchUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s=chicken';
const restaurantsUrl = 'https://jsonplaceholder.typicode.com/users';

export async function fetchFoodItems() {
  const response = await fetch(mealSearchUrl);
  if (!response.ok) {
    throw new Error('Could not load foods from TheMealDB.');
  }

  const data = await response.json();
  const meals = Array.isArray(data.meals) ? data.meals : [];

  return meals.slice(0, 12).map((meal, index) => ({
    id: meal.idMeal,
    name: meal.strMeal,
    category: normalizeCategory(meal.strCategory),
    price: Number((8.5 + (index % 6) * 1.35).toFixed(2)),
    rating: Number((4.5 + (index % 5) * 0.08).toFixed(1)),
    prepTime: `${12 + (index % 5) * 3} min`,
    calories: 320 + (index % 6) * 55,
    tag: index % 3 === 0 ? 'API pick' : index % 3 === 1 ? 'Fresh' : 'Popular',
    description: meal.strInstructions || 'Freshly prepared and ready for quick delivery.',
    instructions: meal.strInstructions || '',
    image: meal.strMealThumb,
    source: 'TheMealDB',
  }));
}

export async function fetchRestaurants() {
  const response = await fetch(restaurantsUrl);
  if (!response.ok) {
    throw new Error('Could not load restaurant partners.');
  }

  const users = await response.json();
  return users.slice(0, 6).map((user, index) => ({
    id: String(user.id),
    name: `${user.company.name.split('-')[0].trim()} Kitchen`,
    address: `${user.address.street}, ${user.address.city}`,
    rating: Number((4.4 + (index % 5) * 0.1).toFixed(1)),
    openingHours: index % 2 === 0 ? '9:00 AM - 11:00 PM' : '10:00 AM - 10:00 PM',
  }));
}

export function fallbackFoodItems() {
  return PRODUCTS;
}

export function fallbackRestaurants() {
  return [
    {
      id: 'fallback-1',
      name: 'QuickBite Central',
      address: 'Main Food Street, Downtown',
      rating: 4.8,
      openingHours: '9:00 AM - 11:00 PM',
    },
    {
      id: 'fallback-2',
      name: 'Fresh Corner Kitchen',
      address: 'Garden Avenue, Block B',
      rating: 4.6,
      openingHours: '10:00 AM - 10:00 PM',
    },
  ];
}

function normalizeCategory(category) {
  if (!category) return 'Meals';
  if (['Chicken', 'Beef', 'Lamb', 'Pasta', 'Seafood', 'Vegetarian'].includes(category)) return 'Meals';
  if (category === 'Dessert') return 'Dessert';
  if (category === 'Starter' || category === 'Side') return 'Snacks';
  return category;
}
