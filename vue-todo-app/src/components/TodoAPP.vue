<template>
  <div class="container">
    <div class="todo-box">
      <h1>Todo App</h1>

      <div class="input-row">
        <input
          type="text"
          v-model="newTask"
          placeholder="Add your new todo"
          @keyup.enter="addTask"
        />
        <button class="add-btn" @click="addTask">+</button>
      </div>

      <ul class="todo-list">
        <li v-for="(task, index) in tasks" :key="index">
          <div class="task-content">
            <input type="checkbox" v-model="task.done" />
            <span :class="{ done: task.done }">{{ task.text }}</span>
          </div>
          <button class="delete-btn" @click="removeTask(index)">Delete</button>
        </li>
      </ul>

      <div v-if="tasks.length > 0" class="footer">
        <p>You have {{ tasks.length }} pending tasks</p>
        <button class="clear-btn" @click="clearAll">Clear All</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const newTask = ref("");
const tasks = ref(JSON.parse(localStorage.getItem("tasks") || "[]"));

watch(tasks, (val) => localStorage.setItem("tasks", JSON.stringify(val)), {
  deep: true,
});

const addTask = () => {
  if (newTask.value.trim() !== "") {
    tasks.value.push({ text: newTask.value, done: false }); // Added "done"
    newTask.value = "";
  }
};

const removeTask = (index) => {
  tasks.value.splice(index, 1);
};

const clearAll = () => {
  tasks.value = [];
};
</script>

<style scoped>
/* Background */

.container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom right, #0f172a, #2563eb);
  background-attachment: fixed;
  background-repeat: no-repeat;
  background-size: cover;
  margin: 0;
  padding: 0;
}

/* To-do box */

.todo-box {
  background: white;
  padding: 30px;
  width: 350px;
  border-radius: 12px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  text-align: center;
}

/* Header */
h1 {
  margin-bottom: 20px;
  font-size: 24px;
  font-weight: bold;
}

/* Input row */
.input-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.input-row input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
}

.add-btn {
  margin-left: 8px;
  background: #25bdeb;
  color: white;
  border: none;
  border-radius: 8px;
  width: 40px;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
}

/* Task list */
.todo-list {
  list-style: none;
  padding: 0;
  margin-bottom: 20px;
}

.todo-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f3f4f6;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 8px;
}

.delete-btn {
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 5px 8px;
  cursor: pointer;
}

/* Footer */
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.clear-btn {
  background: #8b5cf6;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
}
</style>
