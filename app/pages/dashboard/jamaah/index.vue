<script setup>
import { ref, onMounted, computed } from "vue";
import { fetchAPI } from "~/utils/api";
import { Search, Filter, RotateCcw, User2, Mail, Phone } from "lucide-vue-next";

const jamaah = ref([]);
const selectData = ref([]);
const selectedFilter = ref("all");
const searchQuery = ref("");
const showFilter = ref(false);

onMounted(async () => {
  jamaah.value = await fetchAPI("/dashboard/user/jamaah");

  const rawSelect = await fetchAPI("/dashboard/user/jamaah/select-data");
  selectData.value = (rawSelect.data || rawSelect).map((item) => ({
    value: item.id,
    label: item.fullName,
  }));
});

const filteredJamaah = computed(() => {
  let data = jamaah.value.data || [];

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
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2">
          <User2 class="w-6 h-6 text-blue-600" />
          Jamaah
        </h1>
        <p class="text-gray-600">Daftar jamaah yang terdaftar di Maslam Apps.</p>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col sm:flex-row justify-between gap-3">
      <div class="relative w-full sm:w-1/3">
        <Search class="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama, email, atau telepon..."
          class="border rounded-lg pl-10 pr-4 py-2 w-full focus:ring focus:ring-blue-200"
        />
      </div>
      <div class="flex gap-2">
        <button
          @click="showFilter = true"
          class="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          <Filter class="w-4 h-4" /> Filter
        </button>
        <button
          @click="resetFilters"
          class="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition"
        >
          <RotateCcw class="w-4 h-4" /> Reset
        </button>
      </div>
    </div>

    <!-- Cards -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="j in filteredJamaah"
        :key="j.id"
        class="bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col gap-3"
      >
        <div class="flex items-center gap-3">
          <div class="bg-blue-100 text-blue-600 w-12 h-12 flex items-center justify-center rounded-full font-bold">
            {{ j.fullName.charAt(0) }}
          </div>
          <div>
            <h2 class="font-semibold text-lg">{{ j.fullName }}</h2>
            <p class="text-sm text-gray-500">ID: {{ j.id }}</p>
          </div>
        </div>
        <div class="text-gray-600 space-y-1 text-sm">
          <p class="flex items-center gap-2"><Mail class="w-4 h-4" /> {{ j.email }}</p>
          <p class="flex items-center gap-2"><Phone class="w-4 h-4" /> {{ j.phone || "-" }}</p>
        </div>
        <div class="flex justify-end">
          <NuxtLink
            :to="`/dashboard/jamaah/${j.id}`"
            class="text-blue-600 hover:underline font-medium text-sm"
          >
            Detail →
          </NuxtLink>
        </div>
      </div>
      <div
        v-if="!filteredJamaah.length"
        class="col-span-full text-center text-gray-500 py-6"
      >
        Tidak ada data ditemukan.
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
          class="w-full border rounded-lg px-4 py-2 mb-6 focus:ring focus:ring-blue-200"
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
        <div class="flex justify-end gap-2">
          <button
            @click="showFilter = false"
            class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg shadow hover:bg-gray-200"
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
