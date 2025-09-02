<template>
  <aside class="w-64 bg-blue-500 text-white min-h-screen flex flex-col">
    <!-- Logo -->
    <div class="flex items-center gap-3 px-6 py-6">
      <div
        class="flex items-center justify-center w-12 h-12 rounded-full bg-white text-blue-500 font-bold text-xl"
      >
        M
      </div>
      <div>
        <h1 class="text-lg font-bold">Maslam Cash</h1>
        <p class="text-sm text-gray-100">Payment Gateway</p>
      </div>
    </div>

    <!-- Menu -->
    <nav class="flex-1 px-3 py-6 space-y-1">
      <!-- Dashboard -->
      <NuxtLink
        to="/dashboard"
        class="flex items-center px-4 py-2 rounded-lg transition-colors"
        :class="[
          isActive('/dashboard')
            ? 'bg-blue-600 text-white font-semibold'
            : 'text-gray-100 hover:bg-blue-600'
        ]"
      >
        <Home class="w-5 h-5 mr-3" />
        Dashboard
      </NuxtLink>

      <!-- Collapsible Masjid Menu -->
      <div>
        <button
          @click="toggleMasjid"
          class="flex items-center w-full px-4 py-2 rounded-lg transition-colors"
          :class="[
            openMasjid ? 'bg-blue-600 text-white' : 'text-gray-100 hover:bg-blue-600'
          ]"
        >
          <Landmark class="w-5 h-5 mr-3" />
          <span class="flex-1 text-left">Masjid</span>
          <ChevronRight
            class="w-4 h-4 transition-transform"
            :class="{ 'rotate-90': openMasjid }"
          />
        </button>
        <transition name="slide">
          <div v-if="openMasjid" class="ml-6 mt-2 space-y-1">
            <NuxtLink
              to="/dashboard/organization"
              class="flex items-center px-3 py-2 text-sm rounded-md hover:bg-blue-600"
              :class="[
                isActive('/dashboard/organization')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-200'
              ]"
            >
              <Building2 class="w-4 h-4 mr-2" />
              Organization
            </NuxtLink>
            <NuxtLink
              to="/dashboard/dkm"
              class="flex items-center px-3 py-2 text-sm rounded-md hover:bg-blue-600"
              :class="[
                isActive('/dashboard/dkm')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-200'
              ]"
            >
              <Users class="w-4 h-4 mr-2" />
              DKM
            </NuxtLink>
            <NuxtLink
              to="/dashboard/jamaah"
              class="flex items-center px-3 py-2 text-sm rounded-md hover:bg-blue-600"
              :class="[
                isActive('/dashboard/jamaah')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-200'
              ]"
            >
              <UserRound class="w-4 h-4 mr-2" />
              Jamaah
            </NuxtLink>
          </div>
        </transition>
      </div>

      <!-- Other Menus (below Masjid) -->
      <NuxtLink
        v-for="item in otherMenus"
        :key="item.to"
        :to="item.to"
        class="flex items-center px-4 py-2 rounded-lg transition-colors"
        :class="[
          isActive(item.to)
            ? 'bg-blue-600 text-white font-semibold'
            : 'text-gray-100 hover:bg-blue-600'
        ]"
      >
        <component :is="item.icon" class="w-5 h-5 mr-3" />
        {{ item.label }}
      </NuxtLink>
    </nav>

    <!-- Footer -->
    <div class="px-6 py-4 border-t border-blue-400 text-gray-100 text-sm">
      © 2025 Maslam Cash
    </div>
  </aside>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import {
  Home,
  Landmark,
  ChevronRight,
  Settings,
  Wallet,
  ReceiptText,
  FileSearch,
  Building2,
  Users,
  UserRound,
} from "lucide-vue-next";

const route = useRoute();
const openMasjid = ref(true); // default open

// Menu di bawah Masjid
const otherMenus = [
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/wallet", label: "Wallet", icon: Wallet },
  { to: "/dashboard/transaction", label: "Transaction", icon: ReceiptText },
  { to: "/dashboard/audit", label: "Audit", icon: FileSearch },
];

const isActive = (path) => {
  return route.path.startsWith(path);
};

const toggleMasjid = () => {
  openMasjid.value = !openMasjid.value;
};
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}
.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 200px;
}
</style>
