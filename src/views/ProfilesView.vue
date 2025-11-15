<script setup lang="ts">
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import ProfileCard from '@/components/profiles/ProfileCard.vue'
</script>

<template>
  <DashboardLayout>
    <template #title>Profiles</template>

    <!-- Hero Section - Love Declaration -->
    <div class="mb-8 text-center">
      <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
        Meet the couple behind Pop Finance 💕
      </h2>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Frej & Laurapop - Married, in love, and managing money together
      </p>
    </div>

    <!-- Profile Cards with Heart Animation -->
    <div class="relative">
      <!-- Desktop: Side by side with heart between -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <!-- Frej's Profile -->
        <ProfileCard cardholder="FREJ SUNDQVIST" />

        <!-- Laurapop's Profile -->
        <ProfileCard cardholder="LAURA SCHRATT" />
      </div>

      <!-- Animated Heart (Desktop only) -->
      <div class="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <div class="relative">
          <!-- Main Heart -->
          <div class="heart-container">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-16 h-16 heart-icon"
            >
              <path
                d="M16 28c-1-.8-2-1.5-3-2.3-4-3.2-7-5.6-7-9.7 0-3 2.2-5 5-5 1.8 0 3.5 1 4.5 2.5C16.5 11 18.2 10 20 10c2.8 0 5 2 5 5 0 4.1-3 6.5-7 9.7-1 .8-2 1.5-3 2.3z"
                fill="url(#heart-gradient)"
                class="animate-pulse"
              />
              <defs>
                <linearGradient id="heart-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:#ec4899;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#ef4444;stop-opacity:1" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <!-- Floating hearts -->
          <div class="floating-heart floating-heart-1">❤️</div>
          <div class="floating-heart floating-heart-2">💕</div>
          <div class="floating-heart floating-heart-3">💖</div>
        </div>
      </div>

      <!-- Mobile Heart -->
      <div class="lg:hidden flex justify-center my-6">
        <div class="text-6xl animate-pulse">💕</div>
      </div>
    </div>

    <!-- Relationship Stats (Optional) -->
    <div class="mt-12 card text-center">
      <h3 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Together, they're unstoppable 🚀
      </h3>
      <p class="text-lg text-gray-600 dark:text-gray-300">
        Two amazing people, one shared journey through life and finances
      </p>
    </div>
  </DashboardLayout>
</template>

<style scoped>
.heart-container {
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 50%;
  padding: 1rem;
  box-shadow: 0 8px 32px rgba(236, 72, 153, 0.3);
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  10%, 30% {
    transform: scale(1.1);
  }
  20%, 40% {
    transform: scale(1.05);
  }
}

.floating-heart {
  position: absolute;
  font-size: 1.5rem;
  opacity: 0;
  animation: float-up 3s ease-in-out infinite;
}

.floating-heart-1 {
  top: -20px;
  left: -30px;
  animation-delay: 0s;
}

.floating-heart-2 {
  top: -30px;
  right: -30px;
  animation-delay: 1s;
}

.floating-heart-3 {
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 2s;
}

@keyframes float-up {
  0% {
    opacity: 0;
    transform: translateY(0) scale(0.8);
  }
  50% {
    opacity: 1;
    transform: translateY(-20px) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-40px) scale(0.8);
  }
}

/* Dark mode adjustments */
.dark .heart-container {
  background: rgba(31, 41, 55, 0.95);
}
</style>
