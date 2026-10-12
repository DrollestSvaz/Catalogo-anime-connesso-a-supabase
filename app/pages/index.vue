<style scoped>
@import '~/assets/main.css'

</style>
<script setup lang="ts">
import type { Database } from '../../types/database.types.ts'

// const value = reactive({value: ''})
const loading = ref<boolean>(false)


// const listaOpere = ref([])
const user = useSupabaseUser();
// console.log(user);


let value = '';
const client = useSupabaseClient<Database>()
const { data: opere, refresh, status } = await useAsyncData('opere', async () => {
  if (value !== '') {
    const { data } = await client
        .from('anime')
        .select('id_anime, image:"Immagine-Position", id_opera!inner(*)')
        .limit(12)
        .ilike("id_opera.titolo_originale", `%${value}%`)
    return data
  } else {
    const { data } = await client
        .from('anime')
        .select('id_anime, image:"Immagine-Position", id_opera!inner(*)' )
        .limit(12)
    // console.log(data)
    return data
  }

})

  async function handleClick(){
    await refresh();
  }

  function call() {
    console.log('click')
  }
</script>

<template>
  <div class="mainBody">
    <div class="HeadStringBrowse">Browse Anime</div>
    <div class="formDiv">
      <input type="text" placeholder="Anime Title" class="inputText" v-model="value" @input="handleClick"/>
      <div v-if="!user" class="loginButton">
        <img src="../assets/login-svgrepo-com.svg" class="svg" alt="" @click.prevent="() => navigateTo('/login')">
      </div>
      <div class="addButton" v-else>
        <img src="../assets/add-square-svgrepo-com.svg" class="svg" alt="" @click.prevent="call">
      </div>
<!--      <input v-if="!user" class="loginButton" type="button" value="../s" @click.prevent="() => {-->
<!--        navigateTo('/login')-->
<!--      }">-->
<!--      <input v-else type="button" class="addButton" value="+" @click.prevent="call">-->

<!--      <input type="button" value="Submit" class="submitButton" @click.prevent="handleClick" />-->
    </div>
    <div class="list">
      <template v-if="status === 'pending'">
        <div class="media-card" v-for="n in 10" :key="n">
          <div class="skeleton-img"></div>
          <div class="skeleton-title"></div>
        </div>
      </template>

      <template v-else>
        <div class="media-card" v-for="dato in opere" :key="dato['id_anime']">
          <img :src="dato.image" alt="">
          <p class="titolo">{{ dato.id_opera.titolo_originale }}</p>
        </div>
      </template>
    </div>

  </div>
</template>




<!--<script setup>-->
<!--import { ref, onMounted } from 'vue'-->
<!--import { createClient } from '@supabase/supabase-js'-->

<!--const config = useRuntimeConfig()-->
<!--const supabase = createClient(config.public.supabaseUrl, config.public.supabaseKey)-->

<!--const todos = ref([])-->

<!--async function getTodos() {-->
<!--  const { data } = await supabase.from('todos').select()-->
<!--  todos.value = data-->
<!--}-->

<!--onMounted(() => {-->
<!--  getTodos()-->
<!--})-->
<!--</script>-->

<!--<template>-->
<!--  <ul>-->
<!--    <li v-for="todo in todos" :key="todo.id">{{ todo.name }}</li>-->
<!--  </ul>-->
<!--</template>-->

