<script setup lang="ts"></script>

<template>
	<div class="w-full flex flex-col max-lg:gap-10 xl:gap-15">
		<div class="text-active xl:text-3xl max-lg:text-center max-lg:text-2xl">
			About Us
		</div>
		<div class="flex flex-col items-center gap-5">
			<div
				class="w-full flex items-center xl:justify-between max-lg:flex-col max-lg:gap-5"
			>
				<NuxtImg
					src="/img/assortmentAboutUs.png"
					class="w-150 h-120 max-lg:w-100 max-lg:h-auto"
				/>
				<div class="wrap-normal max-w-120">
					We were tired of energy drinks. So we created something
					different. It all started with a simple frustration. We were
					tired of the same old energy drinks. Too much sugar,
					questionable sweeteners, artificial flavours and that
					familiar rollercoaster: a sudden burst of energy followed by
					an equally sudden crash. We thought there had to be a better
					way. So we decided to create our own energy drink.
					SternenBlitz Energy was born from the idea that energy
					should feel different. We wanted to create drinks
					<span class="text-title">
						without added sugar, without relying on harsh sweeteners
						and without sacrificing the flavours people actually
						enjoy</span
					>. Our philosophy is simple: energy should be balanced,
					flavour should be extraordinary, and every can should offer
					something worth remembering. We believe in a more gradual
					and consistent energy experience rather than chasing an
					instant rush. No unnecessary sugar overload. No compromises
					just to make another ordinary energy drink. From the unique
					flavours of our Chuvashia collection to unexpected
					inspirations from around the world, every SternenBlitz drink
					has its own character and story. We're not here to make
					another energy drink. We're here to redefine what one can
					be. <span class="text-[#4919F8]">STERNENBLITZ</span>&nbsp;
					<span class="text-active">ENERGY.</span>&nbsp;
					<span class="text-[#EEBB2F]"
						>Energy without the rollercoaster. Born to stand out.
						Made to energize differently.</span
					>
				</div>
			</div>
			<div>
				<BuyButton />
			</div>
		</div>
	</div>
</template>
