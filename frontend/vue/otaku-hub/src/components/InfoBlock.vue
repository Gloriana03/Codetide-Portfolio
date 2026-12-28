<template>
  <div class="info-block">
    <h2 class="info-label">{{ label }}</h2>
    <p class="info-value">{{ value }}</p>
  </div>
</template>

<script>
export default {
  name: 'InfoBlock',
  props: {
    label: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    const designMode = true;

    return designMode
      ? {
          label: 'Studio',
          value: 'Madhouse'
        }
      : {};
  }
};
</script>

<style scoped>
.info-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-label {
  font-family: 'Inter', sans-serif;
  font-size: 32px;
  font-weight: 600;
  color: #000;
  margin-bottom: 0px;
}

.info-value {
  font-family: 'Inter', sans-serif;
  font-size: 28px;
  font-weight: 400;
  color: #000;
}
</style>
