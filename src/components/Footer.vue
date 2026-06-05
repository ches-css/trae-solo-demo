<template>
  <footer class="bg-gray-900 text-gray-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
              </svg>
            </div>
            <span class="text-xl font-bold text-white">EduPro</span>
          </div>
          <p class="text-sm leading-relaxed">{{ t('footer.desc') }}</p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">{{ t('footer.quickLinks') }}</h3>
          <ul class="space-y-2">
            <li><router-link to="/" class="hover:text-white transition-colors text-sm">{{ t('nav.home') }}</router-link></li>
            <li><router-link to="/courses" class="hover:text-white transition-colors text-sm">{{ t('nav.courses') }}</router-link></li>
            <li><router-link to="/instructors" class="hover:text-white transition-colors text-sm">{{ t('nav.instructors') }}</router-link></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white font-semibold mb-4">{{ t('footer.contact') }}</h3>
          <ul class="space-y-2 text-sm">
            <li>{{ t('footer.email') }}</li>
            <li>{{ t('footer.phone') }}</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
        {{ t('footer.copyright') }}
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
