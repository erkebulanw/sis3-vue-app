<template>
  <header class="header">
    <h1>🍳 Recipe Book</h1>
    <nav class="nav">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/recipes">Recipes</RouterLink>
      <RouterLink to="/profile">Profile</RouterLink>
      <RouterLink to="/login">Login</RouterLink>
    </nav>
  </header>

  <main class="content">
    <RouterView />
  </main>
</template>

<style>
body { margin: 0; font-family: system-ui, sans-serif; background: #f6f6f8; }
.header { background: #2d3142; color: #fff; padding: 12px 24px;
  display: flex; justify-content: space-between; align-items: center; }
.header h1 { margin: 0; font-size: 20px; }
.nav { display: flex; gap: 16px; }
.nav a { color: #cfd3e6; text-decoration: none; }
.nav a.router-link-active { color: #fff; font-weight: 600; }
.content { max-width: 960px; margin: 24px auto; padding: 0 16px; }
</style>