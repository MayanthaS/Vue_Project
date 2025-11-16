<template>
  <v-app>
    <v-main class="d-flex align-center justify-center" style="height: 100vh;">
      <v-card width="400" class="pa-6">
        <v-card-title class="text-h5 text-center">Login</v-card-title>

        <v-card-text>
          <v-text-field
            label="Email"
            v-model="email"
            type="email"
            variant="outlined"
            prepend-inner-icon="mdi-email"
          />

          <v-text-field
            label="Password"
            v-model="password"
            type="password"
            variant="outlined"
            prepend-inner-icon="mdi-lock"
          />
        </v-card-text>

        <v-card-actions class="justify-center">
          <v-btn color="primary" @click="login">Login</v-btn>
          <v-btn color="primary" @click="goToRegister">Register</v-btn>
        </v-card-actions>
      </v-card>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// ⭐ Firebase imports
import {
  auth,
  signInWithEmailAndPassword,
  signInWithPopup,
  googleProvider
} from '../firebase'

// optional composable if you use it
import { useAuthState } from '../composables/useAuth'

// state
const router = useRouter()
const email = ref("")
const password = ref("")
const { user } = useAuthState()

// ⭐ LOGIN FUNCTION (WORKING)
const login = async () => {
  if (!email.value || !password.value) {
    alert("Fill all fields")
    return
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, email.value, password.value)

    // optional: email verification check
    // if (!cred.user.emailVerified) {
    //   alert("Please verify your email first")
    //   return
    // }

    alert('Login successful')
    router.push('/dashboard')

  } catch (err) {
    alert(err.message)
  }
}

// ⭐ NAVIGATE TO REGISTER
const goToRegister = () => {
  router.push('/register')
}
</script>
