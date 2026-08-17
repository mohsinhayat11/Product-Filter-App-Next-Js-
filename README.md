# Product List UI with Filtering

A modern and responsive product listing interface built with **Next.js**. The application displays products from a local JSON data source and provides search, category filtering, and price sorting functionality with optimized rendering using React's `useMemo`.

## 🚀 Features

* Display products from a local JSON file
* Search products by name
* Filter products by category
* Sort products by price

  * Default
  * Low to High
  * High to Low
* Optimized filtering and sorting with `useMemo`
* Reusable React components
* Custom dropdown components
* Stable and unique React keys
* Empty-state handling when no products are found
* Responsive design for desktop, tablet, and mobile
* Modern product cards with hover effects
* Clean and professional UI

## 🛠️ Technologies Used

* Next.js
* React
* JavaScript
* CSS
* JSON
* React Hooks

  * `useState`
  * `useMemo`
  * `useEffect`
  * `useRef`

## 📁 Project Structure

```text
product-filter-app/
│
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── ProductCard.jsx
│   ├── ProductFilters.jsx
│   └── ProductList.jsx
│
├── data/
│   └── product.json
│
├── public/
│
├── package.json
└── README.md
```

## ⚡ Performance Optimization

The application uses `useMemo` to avoid unnecessarily repeating filtering and sorting operations on every render.

```jsx
const filteredProducts = useMemo(() => {
  let result = [...products];

  // Search
  // Category filtering
  // Price sorting

  return result;
}, [search, category, sortOrder]);
```

The calculation only runs again when one of these values changes:

* Search term
* Selected category
* Selected sorting option

This helps keep the filtering and sorting logic efficient.

## 🔍 Search

Users can search for products by entering a product name.

The search is:

* Case-insensitive
* Trimmed before filtering
* Based on the product name

Example:

```text
Search: headphones

Result:
Wireless Headphones
```

## 🗂️ Category Filtering

Products can be filtered using the category dropdown.

Available categories are generated dynamically from the JSON data.

Example:

```text
All Categories
Electronics
Footwear
Accessories
Clothing
```

## 💰 Price Sorting

Products can be sorted by price using:

```text
Default
Price: Low to High
Price: High to Low
```

The sorting logic uses JavaScript's numeric comparison:

```jsx
result.sort((a, b) => a.price - b.price);
```

and:

```jsx
result.sort((a, b) => b.price - a.price);
```

A copy of the products array is created before sorting to avoid mutating the original JSON data.

## 🧩 Component Architecture

### ProductCard

Responsible for displaying an individual product.

### ProductList

Responsible for rendering the product collection and handling the empty state.

### ProductFilters

Responsible for the search input, category dropdown, and sorting controls.

### Page

Responsible for:

* Application state
* Search logic
* Category filtering
* Sorting
* `useMemo` optimization
* Connecting components together

## 📱 Responsive Design

The interface is designed to work across different screen sizes.

### Desktop

Products are displayed in a multi-column grid.

### Tablet

The grid automatically adjusts to fewer columns.

### Mobile

Products are displayed in a single-column or two-column layout depending on screen width, and filter controls adapt to smaller screens.

## 📦 Installation

Clone the repository and install dependencies:

```bash
npm install
```

## ▶️ Run the Development Server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## 🏗️ Build for Production

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

## 📊 Data Format

Products are stored in:

```text
data/product.json
```

Each product follows this structure:

```json
{
  "id": 1,
  "name": "Wireless Headphones",
  "category": "Electronics",
  "price": 79.99,
  "image": "image-url"
}
```

The unique `id` is used as the React key when rendering product lists:

```jsx
key={product.id}
```

This provides stable and unique keys for efficient React rendering.

## 🎯 Task Requirements Covered

| Requirement             | Status |
| ----------------------- | ------ |
| Local JSON product data | ✅      |
| Product listing         | ✅      |
| Category filtering      | ✅      |
| Product search          | ✅      |
| Price sorting           | ✅      |
| `useMemo` optimization  | ✅      |
| Stable unique keys      | ✅      |
| Responsive layout       | ✅      |
| Clean filtering logic   | ✅      |
| Professional UI         | ✅      |

## 👨‍💻 Author

**Mohsin Hayat**

Built as a Next.js product listing and filtering task.
