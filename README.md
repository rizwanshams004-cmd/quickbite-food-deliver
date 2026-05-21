# QuickBite Food Delivery App

QuickBite is an Expo React Native food delivery lab app built to match the supplied React Native Lab Exam scenario. It includes Firebase Authentication, Firestore orders, AsyncStorage favorites, two online API integrations, bottom tab navigation, reusable components, and a polished responsive food delivery UI.

## Requirement Coverage

- Welcome, Signup, Login, Dashboard, Details, Cart, Checkout, Orders, Favorites, and Profile screens.
- Firebase email/password authentication with validation, success alerts, failure alerts, Google sign-in support, and logout.
- Firestore orders under `users/{userId}/orders` with `foodName`, `quantity`, `price`, `orderTime`, and delete support.
- AsyncStorage favorites with add, view, remove, persistence after restart, and Clear All Favorites.
- API 1: TheMealDB food data for food image, name, category, and instructions.
- API 2: JSONPlaceholder restaurant partner data mapped to restaurant name, address, rating, and opening hours.
- FlatList usage for categories, restaurants, API food menu, favorites, and orders.
- Search bar, loading states, API fallback handling, reusable food cards, custom buttons, custom header, splash screen, bottom tabs, and responsive spacing.
- Bonus cart and checkout flow included.

## Project Structure

```txt
src/
  components/
    Food Card: ProductCard.js
    Custom Button: PrimaryButton.js
    Search Bar: SearchBar.js
    RestaurantCard.js
  context/
    AuthContext.js
    CartContext.js
    FavoritesContext.js
  data/
    products.js
  navigation/
    AppNavigator.js
  screens/
    OnboardingScreen.js
    LoginScreen.js
    RegisterScreen.js
    HomeScreen.js
    ProductDetailScreen.js
    CartScreen.js
    CheckoutScreen.js
    OrdersScreen.js
    FavoritesScreen.js
    ProfileScreen.js
    SplashScreen.js
  services/
    firebase.js
    foodApi.js
  utils/
    authErrors.js
    formatters.js
```

## Install And Run

```bash
npm install
npx expo start
```

Web preview:

```bash
npm run web
```

## Firebase Setup

The provided Firebase config is already in `.env`.

In Firebase Console:

1. Enable Authentication -> Email/Password.
2. Enable Authentication -> Google if you want Continue with Google.
3. Add `localhost`, `127.0.0.1`, and your deployed domain under Authentication -> Settings -> Authorized domains.
4. Create a Firestore database.
5. Paste `firestore.rules` into Firestore -> Rules.

## Firestore Structure

```txt
users/{userId}
  displayName
  email
  photoURL
  provider
  createdAt
  updatedAt
  lastLoginAt

users/{userId}/orders/{orderId}
  foodName
  quantity
  price
  orderTime
  status
  items
  address
  paymentMethod
  createdAt
```

## APIs

- Food API: `https://www.themealdb.com/api/json/v1/1/search.php?s=chicken`
- Restaurant API: `https://jsonplaceholder.typicode.com/users`

If either API fails, QuickBite shows offline fallback content and an error message.

## Google Sign-In Notes

For local web preview, the app uses Firebase popup auth and falls back to redirect if a popup is blocked. Native iOS/Android builds need OAuth client IDs in `.env`:

```txt
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=
```
