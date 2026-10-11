<script setup lang="ts">
import type { Database } from '../types/database.types'

const client = useSupabaseClient<Database>()
const { data: opere } = await useAsyncData('opere', async () => {
  const { data } = await client
      .from('anime')
      .select('*, id_opera(*), studio(*)')
      .limit(10)
  return data
})
</script>

<template>
  <pre>{{ opere }}</pre>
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

