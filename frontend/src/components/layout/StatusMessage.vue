  <template>
  <div :class="['message-box', type]">
    {{ message }}
  </div>
</template>

<script setup>
defineProps({
  message: String,
  type: String
})
</script>

<style scoped>
.message-box {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-weight: bold;
}

.success {
  background: #dcfce7;
  color: #166534;
}

.error {
  background: #fee2e2;
  color: #991b1b;
}
</style>