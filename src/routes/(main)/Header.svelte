<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
</script>

<nav class="navbar bg-base-100 h-16 border-b">
	<div class="navbar-start">
		<div class="dropdown">
			<button class="btn btn-ghost lg:hidden">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-5 w-5"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h8m-8 6h16"
					/></svg
				>
			</button>
			<ul class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
				<li><a href="/">Home</a></li>
				<li><a href="/collections">Tänze</a></li>
				<li><a href="/collections/all">Alle Bilder</a></li>
				<li><a href="/faq">Hilfe/FAQ</a></li>
			</ul>
		</div>
		<a href="/" class="btn btn-ghost normal-case text-xl">Photographie Pflaum</a>
	</div>
	<div class="navbar-center hidden lg:flex">
		<menu class="menu menu-horizontal px-1">
			<li class="text-lg"><a href="/">Home</a></li>
			<li class="text-lg"><a href="/collections">Tänze</a></li>
			<li class="text-lg"><a href="/collections/all">Alle Bilder</a></li>
			<li class="text-lg"><a href="/faq">Hilfe/FAQ</a></li>
		</menu>
	</div>
	<div class="navbar-end">
		<!-- <button class="btn btn-ghost btn-circle">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-5 w-5"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				><path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				/></svg
			>
		</button> -->
		<div class="dropdown dropdown-end">
			<button class="btn btn-ghost btn-circle">
				<div class="indicator">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
						/></svg
					>
					<span class="badge badge-sm indicator-item">{cart.totalItems}</span>
				</div>
			</button>
			<div class="mt-3 z-[1] card card-compact dropdown-content w-52 bg-base-100 shadow border border-gray-500">
				<div class="card-body">
					<span class="font-bold text-lg">{cart.totalItems} Items</span>
					<span class="text-info">Subtotal: {cart.subtotal}</span>
					<div class="card-actions">
						<a href="/cart" class="btn btn-primary btn-block">View cart</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</nav>
