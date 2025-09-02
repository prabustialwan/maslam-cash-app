<template>
  <header class="flex items-center justify-between px-8 py-4 bg-white">
    <div class="flex items-center">
      <div class="bg-gray-100 rounded-lg px-4 py-2 flex items-center gap-3 shadow-sm">
        <div>
          <div class="text-xs text-gray-400 font-semibold">AVAILABLE BALANCE</div>
          <div class="text-lg font-bold text-gray-800">Rp 12.309.499</div>
        </div>
        <button class="bg-gray-900 hover:bg-gray-700 text-white rounded px-2 py-1 ml-2 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <div class="bg-gray-400 rounded-full w-8 h-8 flex items-center justify-center font-bold text-white">SA</div>
      <span class="font-semibold text-gray-700">Super Admin</span>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </header>
</template>