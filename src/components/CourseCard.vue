<template>
  <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
    <div class="aspect-video overflow-hidden">
      <img
        :src="course.image"
        :alt="localizedTitle"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>
    <div class="p-5">
      <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ localizedTitle }}</h3>
      <p class="text-sm text-gray-500 mb-3">{{ course.instructor[locale] }}</p>
      <div class="flex items-center justify-between">
        <span class="text-xl font-bold text-primary-600">
          {{ t('courses.price', { price: course.price }) }}
        </span>
        <button
          @click="$emit('enroll', course)"
          class="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          {{ t('courses.enroll') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  course: { type: Object, required: true }
})

defineEmits(['enroll'])

const { t, locale } = useI18n()
const localizedTitle = computed(() => props.course.title[locale.value])
</script>
