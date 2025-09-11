# TanStack Router: A New Paradigm for Type-Safe Routing

## Problems with Traditional Routing Systems

### 1. Lack of Type Safety in Search Parameters

Most frontend routers (React Router, Next.js, etc.) treat search parameters as simple strings without type inference:

```typescript
// React Router example
const [searchParams] = useSearchParams();
const page = searchParams.get('page'); // string | null
const limit = searchParams.get('limit'); // string | null

// Manual parsing and validation required every time
const pageNumber = page ? parseInt(String(page)) : 1;
const limitNumber = limit ? parseInt(String(limit)) : 10;
```

### 2. No Type Inference for Navigation

```typescript
// Next.js Link - no type checking for query parameters
<Link href={{
  pathname: '/products',
  query: {
    categroy: 'electronics', // Typo! No TypeScript error
    minPrice: '100', // String instead of number - no error
    invalidParam: 'test' // Extra param - no error
  }
}}>
  View Products
</Link>

// Next.js useRouter - same issues
const router = useRouter();
router.push({
  pathname: '/products',
  query: {
    page: 'abc', // Invalid value - no compile-time error
    limit: -10, // Invalid range - no validation
  }
});

// React Router - no better
navigate('/products?page=abc&limit=-10'); // All errors at runtime
```

### 3. Runtime Error Risks

- **Type Mismatches**: Strings passed where numbers are expected, causing NaN errors
- **Missing Required Parameters**: Not detectable at compile time
- **Invalid Value Ranges**: Negative page numbers, limit values <= 0
- **Bugs from Typos**: Mistakes like `categroy` vs `category` that IDE doesn't catch

### 4. Reduced Developer Productivity

```typescript
// Repetitive boilerplate code
function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Same parsing logic written repeatedly
  const filters = {
    category: searchParams.get('category') || 'all',
    minPrice: Number(searchParams.get('minPrice')) || 0,
    maxPrice: Number(searchParams.get('maxPrice')) || Infinity,
    sortBy: searchParams.get('sortBy') || 'name',
    // ... more parameters
  };

  // Manual validation every time
  if (filters.minPrice < 0) filters.minPrice = 0;
  if (filters.maxPrice < filters.minPrice) {
    filters.maxPrice = filters.minPrice;
  }

  return filters;
}
```

## TanStack Router's Solution

### 1. Schema-Based Type Definition with Zod

```typescript
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

const productSearchSchema = z.object({
  category: z.enum(['all', 'electronics', 'clothing']).default('all'),
  minPrice: z.number().min(0).default(0),
  maxPrice: z.number().min(0).optional(),
  sortBy: z.enum(['name', 'price', 'rating']).default('name'),
  page: z.number().int().positive().default(1),
});

export const Route = createFileRoute('/products')({
  validateSearch: productSearchSchema,
});
```

### 2. Perfect Type Inference and Autocompletion

```typescript
// Usage in components
function ProductList() {
  const { category, minPrice, maxPrice, sortBy, page } = Route.useSearch();
  // All fields are correctly typed
  // category: "all" | "electronics" | "clothing"
  // minPrice: number
  // maxPrice: number | undefined
  // sortBy: "name" | "price" | "rating"
  // page: number
}
```

### 3. Type-Safe Navigation

```typescript
const navigate = useNavigate();

// Compile error: typo 'alll' instead of 'all'
navigate({
  search: {
    category: 'alll', // TypeScript error!
  },
});

// Compile error: minPrice must be a number
navigate({
  search: {
    minPrice: '100', // TypeScript error!
  },
});

// Works correctly
navigate({
  search: {
    category: 'electronics',
    minPrice: 100,
    page: 2,
  },
});
```

### 4. Automatic Serialization/Deserialization

```typescript
// URL: /products?category=electronics&minPrice=100&maxPrice=500&page=2

// TanStack Router automatically handles:
// 1. URL parsing
// 2. Type conversion (string to number, boolean, etc.)
// 3. Validation
// 4. Default value application

const search = Route.useSearch();
// search is already parsed and validated
console.log(typeof search.minPrice); // "number" (not string!)
```

## Conclusion

TanStack Router transforms how we handle routing in modern web applications.

By leveraging TypeScript's type system and Zod's schema validation, it eliminates entire categories of bugs that plague traditional routing solutions. No more runtime surprises from typos, type mismatches, or invalid parameters - everything is caught at compile time.

The result is not just safer code, but a dramatically improved developer experience with full IDE support, autocompletion, and refactoring capabilities.

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Key Features

- **100% Type-Safe Routing**: Routes, parameters, and search queries all type-checked
- **File-Based Routing**: Intuitive folder structure
- **Automatic Code Splitting**: Performance optimization
- **Zod Integration**: Powerful schema validation
- **Optimized Developer Experience**: Autocompletion, refactoring support

## Tech Stack

- React 19 + TypeScript
- TanStack Router (file-based routing)
- Vite (build tool)
- Zod (schema validation)
- Tailwind CSS v4 (styling)
