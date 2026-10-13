<style scoped>
@import '~/assets/main.css';

</style>
<script setup lang="ts">
import type { Database } from '../../types/database.types.ts'
const user = useSupabaseUser();
let value = ref('');
let compact = ref(false);

const client = useSupabaseClient<Database>()
const { data: opere, refresh, status } = await useAsyncData('opere', async () => {
  let query;
  if (compact.value) {
    query = client.from('group_anime').select('id_anime, titolo_originale, image')
    if (value.value)
      query = query.ilike('titolo_originale', `%${value.value}%`)
    const {data, error} = await query;

    if (error)
      throw error;
    else
      return data.map(d => ({
        id_anime: d.id_anime,
        titolo: d.titolo_originale,
        image: d.image,
      }));
  } else {
    let query = client
        .from('anime')
        .select(`id_anime, id_opera!inner(*), image:"Immagine-Position"`)
        .order('id_opera(titolo_originale)', { ascending: true })
    if (value.value !== '')
      query = query.ilike('id_opera.titolo_originale', `%${value.value}%`)

    const {data, error} = await query;

    if (error)
      throw error;
    else
      return data.map(d => ({
        id_anime: d.id_anime,
        titolo: d.id_opera.titolo_originale,
        image: d.image,
      }));
  }

  if (error) throw error
  else return data
}, {watch: [value, compact]})


</script>

<template>
  <div class="mainBody">
    <div class="HeadStringBrowse">Browse Anime</div>
    <div class="formDiv">
      <input type="text" placeholder="Anime Title" class="inputText" v-model="value"/>
      <div v-if="!compact" class="compact_list">
        <img src="../assets/compact_list.svg" class="svg" @click.prevent="() => {compact = true}" alt="">
      </div>
      <div v-else class="open_list">
        <img src="../assets/list.svg" class="svg" @click.prevent="() => {compact = false}" alt="">
      </div>


      <div v-if="!user" class="loginButton">
        <img src="../assets/login-svgrepo-com.svg" class="svg" alt="" @click.prevent="() => navigateTo('/login')">
      </div>
      <div class="addButton" v-else>
        <img src="../assets/add-square-svgrepo-com.svg" class="svg" alt="" >
      </div>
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
          <p class="titolo">{{ dato.titolo }}</p>
        </div>
      </template>
    </div>

  </div>
</template>




