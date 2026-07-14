import { ref } from 'vue';
import type { Profile } from './../interfaces/profile.interface';
import { defineStore } from "pinia";

export const useProfileStore = defineStore("profile", () => {
  const profile = ref<Profile>()
  return { profile }
})
