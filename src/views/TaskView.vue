<template>
  <div>
    <h2>Task name: {{ task.name }}</h2>
  </div>

  <ul>
    <li>
      <button @click="deleteTask">Delete</button>
    </li>
  </ul>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute } from 'vue-router'

const route = useRoute()
const task = ref('')

onMounted(async () => {
  loadTask()
})

function loadTask() {
  const taskId = Number(route.params.id)

  axios.get(`/tasks/${taskId}`)
    .then(response => {
      task.value = response.data
    })
    .catch(error => {
      console.error('Failed to load task:', error)
    })
}

function deleteTask() {
  const taskId = Number(route.params.id)

  axios.delete(`/tasks/${taskId}`)
    .then(() => {
      window.location.replace('/')
    })
    .catch(error => {
      console.error('Failed to delete task:', error)
    })
}

</script>