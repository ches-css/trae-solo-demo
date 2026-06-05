<template>
  <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 text-center group">
    <div class="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
      <img
        :src="instructor.avatar"
        :alt="localizedName"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>
    <h3 class="text-lg font-semibold text-gray-900">{{ localizedName }}</h3>
    <p class="text-sm text-primary-600 font-medium mt-1">{{ instructor.title[locale] }}</p>
    <p class="text-xs text-gray-400 mt-1">{{ instructor.specialty[locale] }}</p>
    <p class="text-sm text-gray-600 mt-3 leading-relaxed">{{ instructor.bio[locale] }}</p>
    <div class="mt-4 inline-flex items-center px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
      {{ t('instructors.coursesCount', { count: instructor.coursesCount }) }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  instructor: { type: Object, required: true }
})

const { t, locale } = useI18n()
const localizedName = computed(() => props.instructor.name[locale.value])
</script>
