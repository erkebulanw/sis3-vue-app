# Recipe Book (SIS 3, JS Framework Vue)

Multi-page Vue 3 application that loads data from a public mock API with axios.

**Demo:** <ссылка на деплой, если будет>
**API:** https://dummyjson.com (recipes + auth)

## Features

- 6 pages: Home, Recipes, Recipe details, New recipe, Login, Profile, plus a 404 page
- Header and navigation bar on every page
- Dynamic routing (`/recipes/:id`)
- Lazy loading of all routes (`() => import(...)`)
- Authorization: login via token, token stored in `localStorage`, protected routes (`/profile`, `/recipes/new`) with a navigation guard
- Loading and error states (with a retry button) on every page that fetches data
- CRUD with axios: list/read (GET), create (POST), update (PUT), delete (DELETE)
- Axios instance with an interceptor that adds the `Authorization` header

> Note: dummyjson is a fake API. Create, update and delete requests return a successful response but do not change data on the server.

## Tech stack

Vue 3 (Composition API, `<script setup>`), Vue Router 4, axios, Vite

## Project structure

```
src/
  api/          axios client and recipe requests
  components/   AppLoader, ErrorMessage, RecipeForm
  router/       routes, lazy loading, auth guard
  stores/       auth state (token, user, login, logout)
  views/        pages
```

## Test account

- username: `emilys`
- password: `emilyspass`

## Run locally

```bash
git clone https://github.com/erkebulanw/sis3-vue-app.git
cd sis3-vue-app
npm install
npm run dev
```

Open http://localhost:5173