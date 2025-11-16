<template>
  <v-app>
    <v-main class="pa-4">
      <v-container>
        <v-card class="pa-4">
          <v-card-title class="text-h6">Notes Manager</v-card-title>
          <v-card-text>
            <v-text-field
              label="New Note"
              v-model="newNote"
              @keyup.enter="addNote"
              placeholder="Type a note and press Enter"
            />
            <v-btn color="primary" class="mt-2" @click="addNote">Add Note</v-btn>
          </v-card-text>

          <v-divider class="my-4"></v-divider>

          <v-list>
            <v-list-item v-for="note in notes" :key="note.id">
              <v-list-item-content>
                <div v-if="editId !== note.id">{{ note.text }}</div>
                <v-text-field
                  v-else
                  v-model="editText"
                  @keyup.enter="updateNote(note.id)"
                  dense
                />
              </v-list-item-content>
              <v-list-item-action>
                <v-btn icon @click="startEdit(note)">
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
                <v-btn icon @click="deleteNote(note.id)">
                  <v-icon color="red">mdi-delete</v-icon>
                </v-btn>
              </v-list-item-action>
            </v-list-item>
          </v-list>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

// State
const newNote = ref('')
const notes = ref([])  // Example: { id: 1, text: 'My note' }
const editId = ref(null)
const editText = ref('')

// Add note
const addNote = () => {
  if (!newNote.value.trim()) return
  notes.value.push({
    id: Date.now(),
    text: newNote.value.trim()
  })
  newNote.value = ''
}

// Delete note
const deleteNote = (id) => {
  notes.value = notes.value.filter(n => n.id !== id)
}

// Start editing
const startEdit = (note) => {
  editId.value = note.id
  editText.value = note.text
}

// Update note
const updateNote = (id) => {
  const note = notes.value.find(n => n.id === id)
  if (note) {
    note.text = editText.value
  }
  editId.value = null
  editText.value = ''
}
</script>
