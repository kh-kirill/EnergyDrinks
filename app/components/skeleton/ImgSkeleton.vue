<script setup lang="ts">
	const props = withDefaults(
		defineProps<{
			size?: "normal" | "square";
		}>(),
		{ size: "normal" },
	);
	const defaultClass = "bg-gray-300 rounded-lg dark:bg-gray-600";
</script>
<template>
	<div class="animate-pulse">
		<div
			v-if="size == 'normal'"
			class="xl:w-100 xl:h-140 max-lg:w-70 max-lg:h-80"
			:class="defaultClass"
		></div>
		<div
			v-else-if="size == 'square'"
			class="xl:w-100 xl:h-100 max-lg:w-70 max-lg:h-50"
			:class="defaultClass"
		></div>
	</div>
</template>
