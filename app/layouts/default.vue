<script setup lang="ts">
	import Footer from "~/components/app/Footer.vue";
	import Header from "~/components/app/Header.vue";
</script>

<template>
	<div
		class="min-h-screen mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 overflow-y-hidden"
	>
		<Header />
		<main class="py-10">
			<slot />
		</main>
		<Footer />
	</div>
</template>
