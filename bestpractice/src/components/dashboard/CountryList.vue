<template>
  <div class="space-y-4">
    <div 
      v-for="(country, index) in countries" 
      :key="index"
      class="flex items-center justify-between p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div class="flex items-center space-x-3">
        <span class="text-xl">{{ country.flag }}</span>
        <span class="font-medium text-gray-800">{{ country.name }}</span>
      </div>
      <div class="flex items-center space-x-4">
        <div class="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            class="h-full bg-blue-500 rounded-full" 
            :style="{ width: `${country.value}%` }"
          ></div>
        </div>
        <span class="text-sm font-medium text-gray-600 w-8 text-right">{{ country.value }}%</span>
      </div>
    </div>
    
    <!-- Empty state -->
    <div v-if="!countries || countries.length === 0" class="text-center py-8">
      <div class="text-gray-400 mb-2">
        <svg class="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <p class="text-gray-500 text-sm">No country data available</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CountryList',
  props: {
    countries: {
      type: Array,
      required: true,
      default: () => []
    }
  }
};
</script>

<style scoped>
/* Add any custom styles here */
</style>
