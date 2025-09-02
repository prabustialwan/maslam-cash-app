<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchAPI } from "~/utils/api";

const route = useRoute();
const router = useRouter();
const orgDetail = ref(null);

onMounted(async () => {
  const res = await fetchAPI(`/dashboard/organization/${route.params.id}`);
  orgDetail.value = res.data;
});

definePageMeta({
  layout: "dashboard",
});
</script>

<template>
  <div class="p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Detail Masjid</h1>
      <button
        class="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
        @click="router.push('/dashboard/organization')"
      >
        ← Kembali
      </button>
    </div>

    <!-- Detail Card -->
    <div
      v-if="orgDetail"
      class="bg-white shadow-md rounded-xl p-6 max-w-2xl space-y-6"
    >
      <!-- Gambar -->
      <div v-if="orgDetail.fileName" class="flex justify-center">
        <img
          :src="orgDetail.fileName"
          alt="Organization Logo"
          class="w-32 h-32 object-cover rounded-lg border"
        />
      </div>

      <!-- Info -->
      <div class="space-y-4">
        <div>
          <h2 class="font-semibold text-gray-600">Nama</h2>
          <p class="text-lg font-medium">{{ orgDetail.name }}</p>
        </div>
        <div>
          <h2 class="font-semibold text-gray-600">Alamat</h2>
          <p>{{ orgDetail.address || '-' }}</p>
        </div>
        <div class="grid grid-cols-2 gap-6">
          <div>
            <h2 class="font-semibold text-gray-600">Latitude</h2>
            <p>{{ orgDetail.latitude }}</p>
          </div>
          <div>
            <h2 class="font-semibold text-gray-600">Longitude</h2>
            <p>{{ orgDetail.longitude }}</p>
          </div>
        </div>
        <div>
          <h2 class="font-semibold text-gray-600">Masjid ID</h2>
          <p class="font-mono text-sm text-gray-700">
            {{ orgDetail.masjidId }}
          </p>
        </div>
      </div>
    </div>

    <div v-else class="text-gray-500">⏳ Memuat detail...</div>
  </div>
</template>
