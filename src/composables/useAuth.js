// src/composables/useAuth.js
import { ref } from 'vue'
import { auth, onAuthStateChanged } from '../firebase'

const user = ref(null)
const loading = ref(true)

onAuthStateChanged(auth, (u) => {
  user.value = u ? {
    uid: u.uid,
    email: u.email,
    emailVerified: u.emailVerified,
    displayName: u.displayName
  } : null
  loading.value = false
})

export function useAuthState() {
  return { user, loading }
}
