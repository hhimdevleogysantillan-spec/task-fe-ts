<script setup lang="ts">
import axios from 'axios'
import { onMounted, ref } from 'vue'

const weather = ref()
const loading = ref<boolean>(false)

const fetchWeather = async () => {
  const weatherApiKey = import.meta.env.VITE_WEATHER_API_KEY

  if (!weatherApiKey) {
    console.error('Api key is missing')
    return
  }

  loading.value = true
  try {
    const response = await axios.get('/api/weather')

    weather.value = response.data
  } catch (error) {
    console.error('Unable to fetch weather. ', error)
  } finally {
    loading.value = false
  }
}

onMounted(fetchWeather)
</script>

<template>
  <v-card class="max-w-sm mx-auto mt-8 rounded-xl shadow-md" v-if="weather">
    <v-card-text>
      <!-- Location -->
      <div class="text-center mb-4">
        <h2 class="text-xl font-bold">
          {{ weather.location.name }}
        </h2>
        <p class="text-sm text-gray-500">
          {{ weather.location.country }}
        </p>
      </div>

      <!-- Weather icon -->
      <div class="flex justify-center">
        <img
          :src="`https:${weather.current.condition.icon}`"
          :alt="weather.current.condition.text"
          class="w-20 h-20"
        />
      </div>

      <!-- Temperature -->
      <div class="text-center mt-2">
        <p class="text-4xl font-bold">{{ weather.current.temp_c }}°C</p>
        <p class="text-gray-600">
          {{ weather.current.condition.text }}
        </p>
      </div>

      <!-- Extra info -->
      <div class="grid grid-cols-2 gap-4 mt-6 text-sm">
        <div class="text-center">
          <p class="font-medium">Humidity</p>
          <p>{{ weather.current.humidity }}%</p>
        </div>
        <div class="text-center">
          <p class="font-medium">Wind</p>
          <p>{{ weather.current.wind_kph }} km/h</p>
        </div>
      </div>
    </v-card-text>
  </v-card>

  <!-- Loading state -->
  <div v-else-if="loading" class="text-center mt-8">
    <v-progress-circular indeterminate />
  </div>
</template>
