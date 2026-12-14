<script setup lang="ts">
	import ImgSkeleton from "./skeleton/ImgSkeleton.vue";

	const testProducts = ref<Product[]>([
		{
			id: "1",
			title: "Germany",
			description: "",
			price: 800,
			img: "",
			rating: 5,
		},
		{
			id: "2",
			title: "Volga",
			description: "",
			price: 500,
			img: "",
			rating: 4,
		},
		{
			id: "3",
			title: "Shurpa",
			description: "",
			price: 600,
			img: "",
			rating: 5,
		},
	]);
</script>

<template>
	<div class="flex justify-between w-full flex-wrap gap-10">
		<div v-for="product in testProducts">
			<div class="">
				<NuxtImg v-if="product.img" :src="product.img" />
				<div v-else class="animate-pulse">
					<ImgSkeleton />
				</div>
			</div>
			<div>
				{{ product.title }}
			</div>
			<div>rating: {{ product.rating }}</div>
		</div>
	</div>
</template>
