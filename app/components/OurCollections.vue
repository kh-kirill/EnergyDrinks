<script setup lang="ts"></script>
<template>
	<div class="w-full flex flex-col max-lg:gap-10 xl:gap-15">
		<div class="text-active xl:text-3xl max-lg:text-center max-lg:text-2xl">
			Explore Our Collections
		</div>
		<div class="flex flex-col gap-10">
			<div class="flex max-lg:flex-col">
				<NuxtImg src="/img/collections/1.png" />
				<NuxtImg src="/img/collections/2.png" />
				<NuxtImg src="/img/collections/3.png" />
			</div>
			<div class="flex flex-col gap-5">
				<div class="text-2xl">EXPLORE THE WORLD OF STERNENBLITZ</div>
				<div class="px-10 text-xl">
					<ul class="list-disc">
						<li>
							<span class="text-[#EEBB2F]">Chuvashia Line</span> -
							Inspired by Chuvash heritage.
						</li>
						<li class="">
							<span class="text-[#4919F8]">Marine Line</span> -
							Inspired by the sea and the Volga.
						</li>
						<li>
							<span class="text-[#ED19F8]">Country Line</span> -
							Flavours inspired by countries and cultures.
						</li>
					</ul>
				</div>
			</div>
			<div class="flex justify-center">
				<BuyButton />
			</div>
		</div>
	</div>
</template>
