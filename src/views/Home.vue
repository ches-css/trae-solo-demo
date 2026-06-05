<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div class="max-w-2xl">
          <h1 class="text-4xl md:text-5xl font-bold leading-tight">{{ t('home.heroTitle') }}</h1>
          <p class="mt-4 text-lg md:text-xl text-primary-100 leading-relaxed">{{ t('home.heroSubtitle') }}</p>
          <router-link
            to="/courses"
            class="inline-block mt-8 px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
          >
            {{ t('home.heroBtn') }}
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16 md:py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">{{ t('home.featuresTitle') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(feature, i) in features"
            :key="i"
            class="bg-white rounded-xl p-6 text-center hover:shadow-md transition-shadow"
          >
            <div class="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center" :class="feature.bgClass">
              <svg class="w-6 h-6" :class="feature.iconClass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feature.icon"/>
              </svg>
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hot Courses -->
    <section class="py-16 md:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-3xl font-bold text-gray-900">{{ t('home.hotCoursesTitle') }}</h2>
          <router-link to="/courses" class="text-primary-600 hover:text-primary-700 font-medium text-sm">
            {{ t('home.viewMore') }} →
          </router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CourseCard
            v-for="course in hotCourses"
            :key="course.id"
            :course="course"
            @enroll="enrollmentStore.open(course)"
          />
        </div>
      </div>
    </section>

    <!-- Top Instructors -->
    <section class="py-16 md:py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-3xl font-bold text-gray-900">{{ t('home.topInstructorsTitle') }}</h2>
          <router-link to="/instructors" class="text-primary-600 hover:text-primary-700 font-medium text-sm">
            {{ t('home.viewMore') }} →
          </router-link>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <InstructorCard
            v-for="instructor in topInstructors"
            :key="instructor.id"
            :instructor="instructor"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CourseCard from '@/components/CourseCard.vue'
import InstructorCard from '@/components/InstructorCard.vue'
import { courses } from '@/data/courses'
import { instructors } from '@/data/instructors'
import { enrollmentStore } from '@/composables/useEnrollment'

const { t } = useI18n()

const hotCourses = computed(() => courses.filter(c => c.hot))
const topInstructors = computed(() => instructors.slice(0, 3))

const features = computed(() => [
  {
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    bgClass: 'bg-primary-100',
    iconClass: 'text-primary-600',
    title: t('home.feature1Title'),
    desc: t('home.feature1Desc')
  },
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    bgClass: 'bg-accent-100',
    iconClass: 'text-accent-600',
    title: t('home.feature2Title'),
    desc: t('home.feature2Desc')
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    bgClass: 'bg-green-100',
    iconClass: 'text-green-600',
    title: t('home.feature3Title'),
    desc: t('home.feature3Desc')
  },
  {
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    bgClass: 'bg-purple-100',
    iconClass: 'text-purple-600',
    title: t('home.feature4Title'),
    desc: t('home.feature4Desc')
  }
])
</script>
