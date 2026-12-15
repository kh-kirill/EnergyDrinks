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
			line: "Country Line",
		},
		{
			id: "2",
			title: "Volga",
			description: "",
			price: 500,
			img: "",
			rating: 4,
			line: "Marine Line",
		},
		{
			id: "3",
			title: "Shurpa",
			description: "",
			price: 600,
			img: "",
			rating: 5,
			line: "Chuvashia Line",
		},
	]);

	const colors = ["text-[#ED19F8]", "text-[#4919F8]", "text-[#EEBB2F]"];

	// useState гарантирует, что цвет, выбранный на сервере, сохранится на клиенте
	const getRandomColor = () =>
		colors[Math.floor(Math.random() * colors.length)];

	const itemsWithColors = useState("list-random-colors", () => {
		return testProducts.value.map(() => getRandomColor());
	});
</script>

<template>
	<div
		class="w-full gap-10 flex flex-col justify-center max-w-7xl:text-start max-w-xl:text-center max-xl:items-center max-lg:items-center"
	>
		<div class="text-active xl:text-3xl max-lg:text-2xl">
			Featured Collection
		</div>
		<div class="flex w-full flex-wrap gap-2 justify-center max-lg:gap-10">
			<div v-for="(product, index) in testProducts">
				<div class="">
					<NuxtImg v-if="product.img" :src="product.img" />
					<div v-else>
						<ImgSkeleton />
					</div>
				</div>
				<div class="text-title max-lg:text-lg max-lg:text-center">
					{{ product.title }}
				</div>
				<div class="max-lg:flex max-lg:justify-center">
					<StarRating :modelValue="product.rating" :readonly="true" />
				</div>
				<div
					:class="itemsWithColors[index]"
					class="max-lg:text-lg max-lg:text-center"
				>
					{{ product.line }}
				</div>
			</div>
		</div>
	</div>
</template>
