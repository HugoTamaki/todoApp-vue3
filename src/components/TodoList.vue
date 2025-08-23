<template>
  <div>
    <form @submit.prevent="addTodo">
      <input v-model="newTodo" placeholder="Adicionar nova tarefa" />
      <button type="submit">Adicionar</button>
    </form>
    <ul>
      <li v-for="(todo, index) in todos" :key="index">
        <input type="checkbox" @click="updateCompleted(index)" v-model="todo.completed" />
        <a :href="`/tasks/${todo.id}`">
          <span :class="{ done: todo.completed }">{{ todo.name }}</span>
        </a>
        <button @click="removeTodo(index)">🗑</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const newTodo = ref('')
const todos = ref([])

onMounted(async () => {
  loadTodos()
})

function addTodo() {
  if (newTodo.value.trim() === '') return
  axios.post('/tasks', { task: { name: newTodo.value } })
    .then(() => {
      loadTodos()
      newTodo.value = ''
    })
    .catch(error => {
      console.error('Failed to add todo:', error)
    })
}

function loadTodos() {
  axios.get('/tasks')
    .then(response => {
      todos.value = response.data
    })
    .catch(error => {
      console.error('Failed to load todos:', error)
    })
}

function removeTodo(index) {
  axios.delete(`/tasks/${todos.value[index].id}`)
    .then(() => {
      loadTodos()
    })
    .catch(error => {
      console.error('Failed to remove todo:', error)
    })
}

function updateCompleted(index) {
  const todo = todos.value[index]

  axios.put(`/tasks/${todo.id}`, { task: { completed: !todo.completed } })
    .then(() => {
      loadTodos()
    })
    .catch(error => {
      console.error('Failed to update todo:', error)
    })
}
</script>

<style scoped>
.done {
  text-decoration: line-through;
}
</style>
