<script setup lang="ts">
import AdminLogin from '@/components/admin/AdminLogin.vue';
import AdminDashboard from '@/components/admin/AdminDashboard.vue';
import { useAdminSession } from '@/composables/useAdminSession';

const session = useAdminSession();
</script>

<template>
  <div class="min-h-screen bg-background-deep px-3 sm:px-6 py-6 sm:py-10">
    <div class="max-w-5xl mx-auto">
      <AdminDashboard v-if="session.isLoggedIn.value" />
      <AdminLogin v-else />
    </div>
  </div>
</template>
