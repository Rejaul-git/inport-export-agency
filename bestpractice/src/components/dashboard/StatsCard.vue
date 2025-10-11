<template>
  <div class="bg-white rounded-lg shadow p-6 transition-all duration-300 hover:shadow-lg">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm font-medium text-gray-500">{{ title }}</p>
        <p class="text-2xl font-semibold text-gray-900 mt-1">{{ value }}</p>
      </div>
      <div 
        class="p-3 rounded-full"
        :class="{
          'bg-blue-100 text-blue-600': color === 'blue',
          'bg-green-100 text-green-600': color === 'green',
          'bg-purple-100 text-purple-600': color === 'purple',
          'bg-orange-100 text-orange-600': color === 'orange',
        }"
      >
        <component :is="getIconComponent" class="w-6 h-6" />
      </div>
    </div>
    <div v-if="percentage !== undefined" class="mt-4">
      <div class="flex items-center text-sm" :class="{
        'text-green-600': percentage > 0,
        'text-red-600': percentage < 0
      }">
        <span v-if="percentage > 0" class="inline-flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
          {{ percentage }}%
        </span>
        <span v-else class="inline-flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
          {{ Math.abs(percentage) }}%
        </span>
        <span class="text-gray-500 ml-1">vs last month</span>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { Truck, Users, DollarSign, FileText, Package, Clock, CheckCircle, XCircle } from 'lucide-vue-next';

export default {
  name: 'StatsCard',
  props: {
    title: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    },
    icon: {
      type: String,
      required: true,
      validator: (value) => ['truck', 'users', 'dollar-sign', 'file-text', 'package', 'clock', 'check-circle', 'x-circle'].includes(value)
    },
    color: {
      type: String,
      default: 'blue',
      validator: (value) => ['blue', 'green', 'purple', 'orange', 'red'].includes(value)
    },
    percentage: {
      type: Number,
      default: undefined
    }
  },
  setup(props) {
    const iconComponents = {
      'truck': Truck,
      'users': Users,
      'dollar-sign': DollarSign,
      'file-text': FileText,
      'package': Package,
      'clock': Clock,
      'check-circle': CheckCircle,
      'x-circle': XCircle
    };

    const getIconComponent = computed(() => {
      return iconComponents[props.icon] || null;
    });

    return {
      getIconComponent
    };
  }
};
</script>
