<script setup lang="ts">
	const props = withDefaults(
		defineProps<{
			modelValue?: number;
			maxStars?: number;
			readonly?: boolean;
		}>(),
		{
			modelValue: 0,
			maxStars: 5,
			readonly: false,
		},
	);

	const emit = defineEmits<{
		(e: "update:modelValue", value: number): void;
	}>();

	const hoverRating = ref<number>(0);

	// Определяем, закрашена ли звезда сейчас
	const isFilled = (star: number) => {
		if (props.readonly) {
			return star <= props.modelValue;
		}
		return star <= (hoverRating.value || props.modelValue);
	};

	const selectStar = (star: number) => {
		if (props.readonly) return;
		emit("update:modelValue", star);
	};
</script>

<template>
	<div class="inline-flex items-center gap-1" @mouseleave="hoverRating = 0">
		<button
			v-for="star in maxStars"
			:key="star"
			type="button"
			:disabled="readonly"
			class="focus:outline-none transition-transform duration-150"
			:class="
				readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
			"
			@mouseenter="!readonly && (hoverRating = star)"
			@click="selectStar(star)"
			:aria-label="`Оценить на ${star} из ${maxStars}`"
		>
			<svg
				class="w-6 h-6 transition-colors duration-150"
				:class="
					isFilled(star)
						? 'text-yellow-400 fill-yellow-400'
						: 'text-gray-300 fill-gray-300'
				"
				xmlns="http://w3.org"
				viewBox="0 0 24 24"
			>
				<path
					d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
				/>
			</svg>
		</button>
	</div>
</template>
