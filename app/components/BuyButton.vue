<script setup lang="ts">
	import type { Product } from "~/composables/useCart";
	const props = defineProps<{
		product?: Product;
	}>();

	const { addItem } = useCart();

	const addProduct = () => {
		if (props.product) {
			addItem(props.product);
		} else {
			return 0;
		}
	};
</script>
<template>
	<div @click="addProduct" class="cursor-pointer w-max">
		<NuxtImg src="/img/buyButton.png" class="w-20" />
	</div>
</template>
