<style scoped>
@import '../assets/login.css';

</style>

<script setup>
useHead({
  bodyAttrs: { class: 'login-bg' }
})
const email = ref('');
const password = ref('');
const client = useSupabaseClient();
const errore = ref<Error>('');


async function login() {
  const { errore } = await client.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  if (errore) {
    alert('Errore: ' + errore);
  } else navigateTo('/')
}

</script>

<template>
  <div class="mainLogin">
    <div class="miniPage">
      <div class="textLogin">
        <span>Login to Supabase</span>

      </div>
      <div class="inputText">
        <input type="email" placeholder="Email Address" v-model="email" />
        <input type="password" placeholder="Password" v-model="password" />
      </div>
      <div class="bu">
        <input type="submit" value="Login" @click.prevent="login" />
      </div>
    </div>
  </div>
</template>