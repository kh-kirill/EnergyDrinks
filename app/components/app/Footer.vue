<script setup lang="ts">
	const navItems = [
		{ to: "/about", label: "About" },
		{ to: "/shop", label: "shop" },
		{ to: "/support", label: "support" },
		{ to: "/socials", label: "socials" },
	];
</script>

<template>
	<footer class="w-full flex flex-col">
		<!-- Верхняя секция (CTA) -->
		<div
			class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-start"
		>
			<h2 class="text-[#F6B419]">READY FOR THE BLITZ?</h2>
			<h3 class="text-[#1BE613] mt-4">FIND YOUR ENERGY.</h3>
			<p class="mt-6">
				Discover your favourite flavour and join the
				SternenBlitz experience.
			</p>
		</div>

		<!-- Нижняя секция (Меню) -->
		<div class="border-t border-gray-800/50">
			<div
				class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6"
			>
				<!-- Логотип и название -->
				<NuxtLink to="/" class="flex items-center gap-3">
					<!-- Иконка звезды -->
					<svg
						class="w-10 h-10 text-[#3B82F6]"
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<path
							d="M12 1.5L14.5 9.5L22.5 12L14.5 14.5L12 22.5L9.5 14.5L1.5 12L9.5 9.5L12 1.5Z"
						/>
					</svg>

					<div class="flex items-center gap-1">
						<span class="text-[#F6B419]">
							STERNENBLITZ
						</span>
						<span class="text-[#1BE613]">ENERGY</span>
					</div>
				</NuxtLink>

				<!-- Навигация -->
				<nav
					class="uppercase flex items-center gap-4 [&>*:not(:last-child)]:flex [&>*:not(:last-child)]:items-center [&>*:not(:last-child)]:gap-4 [&>*:not(:last-child)]:after:content-[''] [&>*:not(:last-child)]:after:w-1 [&>*:not(:last-child)]:after:h-1 [&>*:not(:last-child)]:after:rounded-full [&>*:not(:last-child)]:after:bg-gray-400"
				>
					<NuxtLink
						v-for="item in navItems"
						:to="item.to"
						class="hover:text-hover first:pl-0 last:pr-0"
					>
						{{ item.label }}
					</NuxtLink>
				</nav>
			</div>
		</div>
	</footer>
</template>
