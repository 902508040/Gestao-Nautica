<template>
  <header class="app-header">
    <div>
      <h1>🚢Gestão Náutica🚢</h1>
      <p>Gestão de marinheiros, barcos e reservas</p>
    </div>

    <div class="user-badge">
      <span>Frontend Vue.js</span>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: #1e3a5f;
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.app-header h1 {
  margin: 0;
  font-size: 28px;
}

.app-header p {
  margin: 4px 0 0;
  opacity: 0.8;
}

.user-badge {
  background: rgba(255,255,255,0.15);
  padding: 10px 14px;
  border-radius: 10px;
}
</style>