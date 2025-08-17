<template>
  <div>
    <input v-model="newTodo" @keyup.enter="addTodo" placeholder="Adicionar nova tarefa" />
    <ul>
      <li v-for="(todo, index) in todos" :key="index">
        <input type="checkbox" v-model="todo.done" />
        <span :class="{ done: todo.done }">{{ todo.text }}</span>
        <button @click="removeTodo(index)">🗑</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const newTodo = ref('')
const todos = ref([])

function addTodo() {
  if (newTodo.value.trim() === '') return
  todos.value.push({ text: newTodo.value, done: false })
  newTodo.value = ''
}

function removeTodo(index) {
  todos.value.splice(index, 1)
}
</script>

<style scoped>
.done {
  text-decoration: line-through;
}
</style>
