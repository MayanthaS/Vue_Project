<template>
  <v-app>
    <v-main class="d-flex align-center justify-center" style="height: 100vh;">
      <v-card width="400" class="pa-6">
        <v-card-title class="text-h5 text-center">Register</v-card-title>

        <v-card-text>
          <v-text-field
            label="First Name"
            v-model="firstName"
            variant="outlined"
            prepend-inner-icon="mdi-account"
          />

          <v-text-field
            label="Last Name"
            v-model="lastName"
            variant="outlined"
            prepend-inner-icon="mdi-account"
          />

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
          <v-btn color="primary" @click="register">Sign Up</v-btn>
          <v-btn color="secondary" @click="goToLogin">Login</v-btn>
        </v-card-actions>
      </v-card>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  auth,
  createUserWithEmailAndPassword,
  sendEmailVerification
} from '../firebase'
import { updateProfile } from 'firebase/auth'


const router = useRouter()

const firstName = ref("")
const lastName = ref("")
const email = ref("")
const password = ref("")

const register = async() => {
if (!firstName.value || !lastName.value || !email.value || !password.value) {
  return alert("Please fill all fields")
}

  try {
    // Create user
    const cred = await createUserWithEmailAndPassword(auth, email.value, password.value)

    // Add displayName to Firebase user
    await updateProfile(cred.user, {
      displayName: `${firstName.value} ${lastName.value}`
    })

    // Send verification email
    await sendEmailVerification(cred.user)

    alert("Registration successful! Verification email sent.")
    router.push('/')
  } catch (err) {
  console.log(err.code, err.message)
  switch(err.code) {
    case 'auth/invalid-email':
      alert("Invalid email format")
      break
    case 'auth/user-not-found':
      alert("No user found with this email")
      break
    case 'auth/wrong-password':
      alert("Incorrect password")
      break
    default:
      alert(err.message)
  }
}

}



const goToLogin = () => {
  router.push('/')
}
</script>
