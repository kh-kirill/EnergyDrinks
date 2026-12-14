<script setup lang="ts">
	import Footer from "~/components/app/Footer.vue";
	import Header from "~/components/app/Header.vue";
</script>

<template>
	<div class="min-h-screen mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<Header />
		<main class="py-10">
			<slot />
		</main>
		<Footer />
	</div>
</template>
