<script setup lang="ts">
	import ImgSkeleton from "~/components/skeleton/ImgSkeleton.vue";
</script>

<script setup lang="ts"></script>

<template>
	<div class="flex flex-col items-center gap-10">
		<section class="w-full flex justify-between max-lg:hidden">
			<div class="w-100 wrap-anywhere xl:text-4xl max-lg:text-lg">
				THE ENERGY OF A NEW GENERATION Discover a new dimension of
				energy. Bold flavours, extraordinary ideas and unforgettable
				experiences.
			</div>
			<div class="content-center">
				<BuyButton />
			</div>
			<div class="max-lg:max-w-50">
				<ImgSkeleton size="square" />
			</div>
		</section>

		<section
			class="w-full flex flex-col justify-center items-center xl:hidden gap-5"
		>
			<div
				class="w-full wrap-anywhere xl:text-4xl max-lg:text-lg text-center"
			>
				THE ENERGY OF A NEW GENERATION Discover a new dimension of
				energy. Bold flavours, extraordinary ideas and unforgettable
				experiences.
			</div>

			<ImgSkeleton size="square" />

			<div class="flex content-center justify-center">
				<BuyButton />
			</div>
		</section>
		<section class="w-full flex justify-center items-center pb-10">
			<FeaturedCollection />
		</section>
		<section class="w-full py-5">
			<SocialProof />
		</section>
		<section class="w-full py-5">
			<AboutUs />
		</section>
		<section class="w-full py-5">
			<OurCollections />
		</section>
	</div>
</template>
