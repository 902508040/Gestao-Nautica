<template>
  <div class="page-container">
    <slot />
  </div>
</template>

<style scoped>
.page-container {
  flex: 1;
  padding: 30px;
  background: #f4f6f9;
  min-height: calc(100vh - 90px);
}
</style>