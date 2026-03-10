<template>
  <div class="app">
    <nav class="nav">
      <router-link to="/">Прогресс-бар</router-link>
      <router-link to="/chart">Диаграмма</router-link>
    </nav>
    <main class="main">
      <router-view :key="$route.fullPath" />
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.nav {
  display: flex;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #fff;
  border-bottom: 1px solid var(--color-border, #e0e0e0);
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.nav a {
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: background 0.2s;
}

.nav a:hover {
  background: #f0f0f0;
}

.main {
  flex: 1;
}
</style>
