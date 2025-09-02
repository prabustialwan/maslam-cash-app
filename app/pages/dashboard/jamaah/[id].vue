<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchAPI } from "~/utils/api";

const route = useRoute();
const router = useRouter();
const jamaahDetail = ref(null);

onMounted(async () => {
  const res = await fetchAPI(`/dashboard/user/jamaah/${route.params.id}`);
  jamaahDetail.value = res.data;
});

definePageMeta({
  layout: "dashboard",
});
</script>

<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold">Detail Jamaah</h1>
      <button
        class="bg-gray-600 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-700"
        @click="router.push('/dashboard/jamaah')"
      >
        ← Kembali
      </button>
    </div>

    <!-- Card Detail -->
    <div
      v-if="jamaahDetail"
      class="bg-white shadow rounded-xl p-6 max-w-2xl space-y-4"
    >
      <!-- Avatar + Basic Info -->
      <div class="flex items-center gap-4">
        <img
          v-if="jamaahDetail.avatar?.imageBig"
          :src="jamaahDetail.avatar.imageBig"
          alt="avatar"
          class="w-20 h-20 rounded-full shadow"
        />
        <div>
          <h2 class="text-xl font-bold">{{ jamaahDetail.fullName }}</h2>
          <p class="text-gray-600">{{ jamaahDetail.email }}</p>
        </div>
      </div>

      <!-- Details -->
      <div class="divide-y">
        <div class="py-3 flex justify-between">
          <span class="font-semibold">No. HP</span>
          <span>{{ jamaahDetail.phone || "-" }}</span>
        </div>
        <div class="py-3 flex justify-between">
          <span class="font-semibold">Status</span>
          <span
            class="px-2 py-1 rounded text-sm"
            :class="jamaahDetail.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'"
          >
            {{ jamaahDetail.status }}
          </span>
        </div>
        <div class="py-3">
          <span class="font-semibold">Roles</span>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="r in jamaahDetail.roles"
              :key="r.id"
              class="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm"
            >
              {{ r.roleName }}
            </span>
          </div>
        </div>
        <div class="py-3">
          <span class="font-semibold">Organizations</span>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="o in jamaahDetail.organizations"
              :key="o.id"
              class="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm"
            >
              {{ o.name }}
            </span>
          </div>
        </div>
        <div class="py-3 flex justify-between">
          <span class="font-semibold">Verified</span>
          <span>
            {{ jamaahDetail.isVerified ? "✔ Yes" : "✖ No" }}
          </span>
        </div>
        <div class="py-3 flex justify-between">
          <span class="font-semibold">Created</span>
          <span>{{ jamaahDetail.created }}</span>
        </div>
        <div class="py-3 flex justify-between">
          <span class="font-semibold">Updated</span>
          <span>{{ jamaahDetail.updated }}</span>
        </div>
      </div>
    </div>

    <div v-else class="text-gray-500">⏳ Memuat detail...</div>
  </div>
</template>
