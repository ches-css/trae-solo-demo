<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="enrollmentStore.visible" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/50" @click="enrollmentStore.close()"></div>

        <!-- Modal -->
        <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
          <button
            @click="enrollmentStore.close()"
            class="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <!-- Success State -->
          <div v-if="submitted" class="text-center py-8">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <p class="text-gray-700 font-medium">{{ t('enrollment.success') }}</p>
          </div>

          <!-- Form -->
          <form v-else @submit.prevent="handleSubmit">
            <h2 class="text-xl font-bold text-gray-900 mb-1">{{ t('enrollment.title') }}</h2>
            <p v-if="enrollmentStore.course" class="text-sm text-primary-600 mb-5">
              {{ t('enrollment.course') }}：{{ enrollmentStore.course.title[locale] }}
            </p>

            <div class="space-y-4">
              <!-- Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">{{ t('enrollment.name') }}</label>
                <input
                  v-model="form.name"
                  type="text"
                  :placeholder="t('enrollment.namePlaceholder')"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  :class="{ 'border-red-500': errors.name }"
                />
                <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
              </div>

              <!-- Email -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">{{ t('enrollment.email') }}</label>
                <input
                  v-model="form.email"
                  type="email"
                  :placeholder="t('enrollment.emailPlaceholder')"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  :class="{ 'border-red-500': errors.email }"
                />
                <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
              </div>

              <!-- Phone -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">{{ t('enrollment.phone') }}</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  :placeholder="t('enrollment.phonePlaceholder')"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  :class="{ 'border-red-500': errors.phone }"
                />
                <p v-if="errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</p>
              </div>

              <!-- Note -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">{{ t('enrollment.note') }}</label>
                <textarea
                  v-model="form.note"
                  :placeholder="t('enrollment.notePlaceholder')"
                  rows="3"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition resize-none"
                ></textarea>
              </div>
            </div>

            <div class="flex space-x-3 mt-6">
              <button
                type="button"
                @click="enrollmentStore.close()"
                class="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                {{ t('enrollment.cancel') }}
              </button>
              <button
                type="submit"
                class="flex-1 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                {{ t('enrollment.submit') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { enrollmentStore } from '@/composables/useEnrollment'

const { t, locale } = useI18n()

const form = reactive({ name: '', email: '', phone: '', note: '' })
const errors = reactive({ name: '', email: '', phone: '' })
const submitted = ref(false)

watch(() => enrollmentStore.visible, (val) => {
  if (val) {
    Object.assign(form, { name: '', email: '', phone: '', note: '' })
    Object.assign(errors, { name: '', email: '', phone: '' })
    submitted.value = false
  }
})

function validate() {
  let valid = true
  Object.assign(errors, { name: '', email: '', phone: '' })

  if (!form.name.trim()) { errors.name = t('enrollment.nameRequired'); valid = false }
  if (!form.email.trim()) { errors.email = t('enrollment.emailRequired'); valid = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = t('enrollment.emailInvalid'); valid = false }
  if (!form.phone.trim()) { errors.phone = t('enrollment.phoneRequired'); valid = false }

  return valid
}

function handleSubmit() {
  if (!validate()) return
  submitted.value = true
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
