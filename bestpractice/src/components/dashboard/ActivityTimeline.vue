<template>
  <div class="space-y-4">
    <div 
      v-for="activity in activities" 
      :key="activity.id"
      class="relative pl-6 pb-6 border-l-2 border-gray-200 last:border-transparent last:pb-0 group"
    >
      <!-- Timeline dot -->
      <div 
        class="absolute w-4 h-4 rounded-full -left-2 top-0.5 flex items-center justify-center"
        :class="getActivityColor(activity.type).bg"
      >
        <div class="w-2 h-2 rounded-full bg-white"></div>
      </div>
      
      <!-- Activity content -->
      <div class="flex justify-between items-start">
        <div>
          <h4 class="text-sm font-medium text-gray-900">{{ activity.title }}</h4>
          <p class="text-sm text-gray-500">{{ activity.description }}</p>
        </div>
        <span class="text-xs text-gray-400 whitespace-nowrap ml-4">{{ activity.time }}</span>
      </div>
      
      <!-- Optional: Action buttons -->
      <div v-if="hasActions(activity)" class="mt-2 flex space-x-2">
        <button 
          v-if="activity.type === 'document'"
          class="text-xs px-2 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100"
        >
          View Document
        </button>
        <button 
          v-if="activity.type === 'shipment'"
          class="text-xs px-2 py-1 rounded bg-green-50 text-green-600 hover:bg-green-100"
        >
          Track Shipment
        </button>
      </div>
    </div>
    
    <!-- Empty state -->
    <div v-if="!activities || activities.length === 0" class="text-center py-8">
      <div class="text-gray-400 mb-2">
        <svg class="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <p class="text-gray-500 text-sm">No recent activities found</p>
    </div>
  </div>
</template>

<script>
import { Clock, FileText, Truck, CheckCircle, XCircle, UserPlus, AlertCircle, MessageSquare } from 'lucide-vue-next';

export default {
  name: 'ActivityTimeline',
  props: {
    activities: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  setup() {
    const activityTypes = {
      shipment: { 
        icon: Truck, 
        bg: 'bg-blue-500',
        text: 'text-blue-600',
        bgLight: 'bg-blue-50',
        border: 'border-blue-200'
      },
      payment: { 
        icon: CheckCircle, 
        bg: 'bg-green-500',
        text: 'text-green-600',
        bgLight: 'bg-green-50',
        border: 'border-green-200'
      },
      document: { 
        icon: FileText, 
        bg: 'bg-purple-500',
        text: 'text-purple-600',
        bgLight: 'bg-purple-50',
        border: 'border-purple-200'
      },
      user: { 
        icon: UserPlus, 
        bg: 'bg-yellow-500',
        text: 'text-yellow-600',
        bgLight: 'bg-yellow-50',
        border: 'border-yellow-200'
      },
      alert: { 
        icon: AlertCircle, 
        bg: 'bg-red-500',
        text: 'text-red-600',
        bgLight: 'bg-red-50',
        border: 'border-red-200'
      },
      message: { 
        icon: MessageSquare, 
        bg: 'bg-indigo-500',
        text: 'text-indigo-600',
        bgLight: 'bg-indigo-50',
        border: 'border-indigo-200'
      }
    };

    const getActivityColor = (type) => {
      return activityTypes[type] || activityTypes.message;
    };

    const hasActions = (activity) => {
      return ['document', 'shipment'].includes(activity.type);
    };

    return {
      getActivityColor,
      hasActions
    };
  }
};
</script>

<style scoped>
/* Custom scrollbar for activity feed */
.activity-feed {
  max-height: 500px;
  overflow-y: auto;
}

.activity-feed::-webkit-scrollbar {
  width: 6px;
}

.activity-feed::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.activity-feed::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.activity-feed::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}
</style>
