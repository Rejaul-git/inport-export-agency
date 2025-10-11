<template>
  <div class="chart-container">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';
import { Chart, registerables } from 'chart.js';

export default {
  name: 'DoughnutChart',
  props: {
    data: {
      type: Object,
      required: true
    },
    options: {
      type: Object,
      default: () => ({})
    },
    height: {
      type: Number,
      default: 300
    },
    width: {
      type: Number,
      default: null
    },
    cutout: {
      type: [String, Number],
      default: '70%'
    }
  },
  setup(props) {
    const chartCanvas = ref(null);
    let chartInstance = null;

    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: props.cutout,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.raw || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = Math.round((value / total) * 100);
              return `${label}: ${value} (${percentage}%)`;
            }
          }
        }
      },
      layout: {
        padding: 10
      },
      elements: {
        arc: {
          borderWidth: 0
        }
      }
    };

    const initChart = () => {
      if (chartInstance) {
        chartInstance.destroy();
      }

      const ctx = chartCanvas.value.getContext('2d');
      
      // Register required chart components
      Chart.register(...registerables);
      
      // Add some spacing between segments
      const dataWithSpacing = {
        ...props.data,
        datasets: props.data.datasets.map(dataset => ({
          ...dataset,
          spacing: 1, // Add small spacing between segments
          borderWidth: 0
        }))
      };
      
      chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: dataWithSpacing,
        options: { ...defaultOptions, ...props.options }
      });
    };

    onMounted(() => {
      initChart();
    });

    onBeforeUnmount(() => {
      if (chartInstance) {
        chartInstance.destroy();
      }
    });

    // Watch for changes in data
    watch(() => props.data, (newData) => {
      if (chartInstance) {
        chartInstance.data = newData;
        chartInstance.update();
      }
    }, { deep: true });

    // Watch for changes in options
    watch(() => props.options, (newOptions) => {
      if (chartInstance) {
        chartInstance.options = { ...defaultOptions, ...newOptions };
        chartInstance.update();
      }
    }, { deep: true });

    return {
      chartCanvas
    };
  }
};
</script>

<style scoped>
.chart-container {
  position: relative;
  height: 300px;
  width: 100%;
}
</style>
