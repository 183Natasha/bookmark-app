<script setup lang="ts">

const {name} = defineProps<{name: string}>()


</script>

<template>
  <div class="profileAvatar">
    <img  class='profileAvatar__img' src="/public/Avatar.png" alt="Изображение пользователя"/>
  <div> Привет, <strong>{{ name }}</strong> </div>
  </div>

</template>

<style scoped>
.profileAvatar{
  display: flex;
  flex-direction: column;
  gap: 24px;
  font-size: 18px;
}

.profileAvatar__img{
  width: 80px;
  height: 80px;
}
</style>
