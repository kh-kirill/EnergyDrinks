<script setup lang="ts">
	const isMobileOpen = ref(false);
	const cartCount = ref(3); // замени на данные из store

	const navItems = [
		{ to: "/catalog", label: "Catalog" },
		{ to: "/new", label: "New!" },
		{ to: "/popularity", label: "Popularity" },
		{ to: "/events", label: "Events" },
	];

	async function handleLogout() {
		isMobileOpen.value = false;
		// await $fetch('/api/auth/logout', { method: 'POST' })
		await navigateTo("/login");
	}
</script>
<template>
	<header class="sticky top-0 z-50 bg-[#050C1B] backdrop-blur">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex items-center justify-between h-16">
				<!-- Лого слева -->
				<NuxtLink
					to="/"
					class="flex items-center gap-2 shrink-0"
				>
					<NuxtImg src="/img/logo.png" class="w-50" />
				</NuxtLink>

				<!-- Нав-меню по центру -->
				<nav
					class="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2"
				>
					<NuxtLink
						v-for="item in navItems"
						:key="item.to"
						:to="item.to"
						class="px-4 py-2 rounded-lg hover:text-hover transition"
						active-class="text-active"
					>
						{{ item.label }}
					</NuxtLink>
				</nav>

				<!-- Корзина и логаут справа -->
				<div class="flex items-center gap-2">
					<!-- Корзина -->
					<NuxtLink
						to="/cart"
						class="relative p-2 rounded-lg transition"
						aria-label="Корзина"
					>
						<NuxtImg src="/img/cart.png" class="w-7" />
						<span
							v-if="cartCount > 0"
							class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-white bg-red-500 rounded-full"
						>
							{{ cartCount > 99 ? "99+" : cartCount }}
						</span>
					</NuxtLink>

					<!-- Логаут -->
					<button
						type="button"
						class="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition"
						@click="handleLogout"
					>
						<NuxtImg src="/img/logout.png" class="w-7" />
					</button>

					<!-- Мобильная кнопка меню -->
					<button
						type="button"
						class="md:hidden p-2 rounded-lg"
						@click="isMobileOpen = !isMobileOpen"
						aria-label="Меню"
					>
						<svg
							v-if="!isMobileOpen"
							class="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 6h16M4 12h16M4 18h16"
							/>
						</svg>
						<svg
							v-else
							class="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>
			</div>

			<!-- Мобильное меню -->
			<transition
				enter-active-class="transition duration-200 ease-out"
				enter-from-class="opacity-0 -translate-y-2"
				enter-to-class="opacity-100 translate-y-0"
				leave-active-class="transition duration-150 ease-in"
				leave-from-class="opacity-100 translate-y-0"
				leave-to-class="opacity-0 -translate-y-2"
			>
				<nav
					v-if="isMobileOpen"
					class="md:hidden py-4 border-t border-gray-200"
				>
					<NuxtLink
						v-for="item in navItems"
						:key="item.to"
						:to="item.to"
						class="block px-4 py-2 rounded-lg hover:bg-gray-100"
						active-class="bg-indigo-50"
						@click="isMobileOpen = false"
					>
						{{ item.label }}
					</NuxtLink>
					<button
						type="button"
						class="w-full mt-2 flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-50"
						@click="handleLogout"
					>
						<NuxtImg src="/img/logout.png" class="w-7" />
					</button>
				</nav>
			</transition>
		</div>
	</header>
</template>
