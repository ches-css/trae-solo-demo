<template>
  <div>
    <!-- Header -->
    <section class="bg-gray-50 py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900">{{ t('courses.title') }}</h1>
        <p class="mt-3 text-gray-600 text-lg">{{ t('courses.subtitle') }}</p>
      </div>
    </section>

    <!-- Filters + Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Category Filters -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button
            v-for="cat in categories"
            :key="cat.key"
            @click="activeCategory = cat.key"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="activeCategory === cat.key
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ cat.label }}
          </button>
        </div>

        <!-- Course Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CourseCard
            v-for="course in filteredCourses"
            :key="course.id"
            :course="course"
            @enroll="enrollmentStore.open(course)"
          />
        </div>

        <!-- Empty State -->
        <div v-if="filteredCourses.length === 0" class="text-center py-16 text-gray-400">
          No courses found.
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CourseCard from '@/components/CourseCard.vue'
import { courses } from '@/data/courses'
import { enrollmentStore } from '@/composables/useEnrollment'

const { t } = useI18n()
const activeCategory = ref('all')

const categories = computed(() => [
  { key: 'all', label: t('courses.all') },
  { key: 'programming', label: t('courses.programming') },
  { key: 'design', label: t('courses.design') },
  { key: 'business', label: t('courses.business') },
  { key: 'language', label: t('courses.language') },
])

const filteredCourses = computed(() =>
  activeCategory.value === 'all'
    ? courses
    : courses.filter(c => c.category === activeCategory.value)
)
</script>
