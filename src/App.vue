<template>
  <div id="app">
    <nav>
      <router-link to="/">🏠 Home</router-link> |
      <router-link to="/about">ℹ️ Sobre</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
nav {
  padding: 1rem;
  background-color: #f3f3f3;
}
nav a {
  margin-right: 10px;
  text-decoration: none;
}
</style>
