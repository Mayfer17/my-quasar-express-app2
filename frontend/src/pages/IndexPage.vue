<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">
      🚀 Quasar + Express Full Stack
    </div>

    <q-card>
      <q-card-section>
        <div class="text-h6">Data from Backend</div>

        <q-spinner v-if="loading" />

        <div v-else>
          <p><b>Git:</b> {{ apiData.git.detail }}</p>
          <p><b>Docker:</b> {{ apiData.docker.detail }}</p>
        </div>

        <q-btn class="q-mt-md" color="primary" @click="fetchData">
          Refresh
        </q-btn>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const apiData = ref({ git: {}, docker: {} })
const loading = ref(true)

const fetchData = async () => {
  try {
    const res = await axios.get(import.meta.env.VITE_API_URL + '/api/demo')
    apiData.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>
