<template>
  <div class="app">
    <header class="header">
      <h1>Gestão Náutica⚓</h1>
    </header>

    <div class="layout">
      <aside class="sidebar">
        <h2>Menu</h2>

        <router-link to="/marinheiros" class="menu-link">
          Marinheiros
        </router-link>

        <router-link to="/barcos" class="menu-link">
          Barcos
        </router-link>

        <router-link to="/reservas" class="menu-link">
          Reservas
        </router-link>
      </aside>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}

.layout {
  display: flex;
}

.sidebar {
  width: 220px;
  background: #243447;
  color: white;
  min-height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.menu-link {
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
}

.menu-link:hover {
  background: rgba(255,255,255,0.15);
}

.content {
  flex: 1;
  padding: 30px;
}
</style>