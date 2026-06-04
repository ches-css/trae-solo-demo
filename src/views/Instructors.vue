<template>
  <div>
    <!-- Header -->
    <section class="bg-gray-50 py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900">{{ t('instructors.title') }}</h1>
        <p class="mt-3 text-gray-600 text-lg">{{ t('instructors.subtitle') }}</p>
      </div>
    </section>

    <!-- Instructors Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <InstructorCard
            v-for="instructor in instructors"
            :key="instructor.id"
            :instructor="instructor"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import InstructorCard from '@/components/InstructorCard.vue'
import { instructors } from '@/data/instructors'
</script>
