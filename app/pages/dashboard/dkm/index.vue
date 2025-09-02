<script setup>
import { ref, onMounted, computed } from "vue";
import { fetchAPI } from "~/utils/api";

const dkm = ref([]);
const selectData = ref([]);
const selectedFilter = ref("all");
const searchQuery = ref("");
const showFilter = ref(false);

onMounted(async () => {
  dkm.value = await fetchAPI("/dashboard/user/dkm");

  const rawSelect = await fetchAPI("/dashboard/user/dkm/select-data");
  selectData.value = (rawSelect.data || rawSelect).map((item) => ({
    value: item.id,
    label: item.fullName,
  }));
});

const filteredDkm = computed(() => {
  let data = dkm.value.data || [];

  if (selectedFilter.value !== "all") {
    data = data.filter((item) => item.id === selectedFilter.value);
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    data = data.filter(
      (item) =>
        item.fullName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone?.toLowerCase().includes(query)
    );
  }

  return data;
});

const resetFilters = () => {
  selectedFilter.value = "all";
  searchQuery.value = "";
};

definePageMeta({ layout: "dashboard" });
</script>

<template>
  <div class="p-6 space-y-6">
    <!-- Card Container -->
    <div class="bg-white shadow rounded-2xl p-6">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-xl font-bold flex items-center gap-2">
          <span class="text-green-600">👤</span> DKM
        </h1>
        <p class="text-gray-500 text-sm">
          Menampilkan daftar DKM aplikasi Maslam Apps.
        </p>
      </div>

      <!-- Search + Action -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <!-- Search -->
        <div class="relative w-full md:w-1/3">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama, email, atau telepon..."
            class="w-full border rounded-lg px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <span class="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>

        <!-- Actions -->
        <div class="flex space-x-2">
          <button
            @click="showFilter = true"
            class="bg-white border px-4 py-2 rounded-lg shadow hover:bg-gray-50 flex items-center gap-2"
          >
            ⚙️ <span>Filter</span>
          </button>
          <button
            @click="resetFilters"
            class="bg-gray-100 border px-4 py-2 rounded-lg shadow hover:bg-gray-200 flex items-center gap-2"
          >
            ♻ <span>Reset</span>
          </button>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead class="bg-gray-50 text-gray-700 text-sm">
            <tr>
              <th class="px-6 py-3 text-left font-semibold">Nama</th>
              <th class="px-6 py-3 text-left font-semibold">Email</th>
              <th class="px-6 py-3 text-left font-semibold">Telepon</th>
              <th class="px-6 py-3 text-center font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="d in filteredDkm"
              :key="d.id"
              class="border-t hover:bg-gray-50"
            >
              <td class="px-6 py-3 font-medium">{{ d.fullName }}</td>
              <td class="px-6 py-3 text-sm text-gray-600">{{ d.email }}</td>
              <td class="px-6 py-3 text-sm text-gray-600">{{ d.phone || "-" }}</td>
              <td class="px-6 py-3 text-center">
                <NuxtLink
                  :to="`/dashboard/dkm/${d.id}`"
                  class="inline-flex items-center justify-center w-10 h-10 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                >
                  👁
                </NuxtLink>
              </td>
            </tr>
            <tr v-if="!filteredDkm.length">
              <td colspan="4" class="text-center text-gray-500 py-6">
                Tidak ada data ditemukan.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Filter Modal -->
    <div
      v-if="showFilter"
      class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    >
      <div class="bg-white rounded-xl shadow-lg p-6 w-96 animate-fadeIn">
        <h2 class="text-lg font-bold mb-4">Filter Data</h2>
        <select
          v-model="selectedFilter"
          class="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-green-500"
        >
          <option value="all">Semua</option>
          <option
            v-for="item in selectData"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
          </option>
        </select>
        <div class="flex justify-end">
          <button
            @click="showFilter = false"
            class="bg-gray-100 border px-4 py-2 rounded-lg hover:bg-gray-200"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}
</style>
