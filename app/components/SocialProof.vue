<script setup lang="ts">
	const reviews = [
		{
			name: "Max",
			text: "An absolutely unique flavour. Never tried anything like it!",
			color: "text-indigo-500", // фиолетовый
		},
		{
			name: "Billy",
			text: "The design is incredible. The taste is even better.",
			color: "text-amber-400", // желтый
		},
		{
			name: "Friedrich",
			text: "SternenBlitz has become my new favourite",
			color: "text-fuchsia-500", // розовый/пурпурный
		},
	];
</script>

<template>
	<div class="w-full flex flex-col max-lg:gap-10 xl:gap-15">
		<div class="text-active xl:text-3xl max-lg:text-center max-lg:text-2xl">
			Social Proof
		</div>
		<div class="text-center xl:text-xl">
			<span class="xl:text-2xl">THE BLITZ COMMUNITY</span><br />
			<span>More than just an energy drink. It's an experience.</span>
		</div>
		<div class="space-y-6">
			<div
				v-for="item in reviews"
				:key="item.name"
				class="flex items-center gap-8 max-w-5xl justify-between"
			>
				<!-- Левая колонка с фиксированной шириной, чтобы правая ровно выровнялась -->
				<div :class="['w-40 shrink-0 font-bold', item.color]">
					• {{ item.name }}:
				</div>

				<!-- Правая колонка с текстом -->
				<div class="font-medium">
					{{ item.text }}
				</div>
			</div>
		</div>
	</div>
</template>
