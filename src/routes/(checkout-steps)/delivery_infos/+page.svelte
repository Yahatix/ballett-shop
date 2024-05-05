<script>
  import Footer from '$src/routes/(main)/Footer.svelte';
  import Steps from '../Steps.svelte';
</script>

<main class="flex flex-col px-4 min-h-[calc(100dvh-52px)] max-w-7xl w-full py-2">
  <Steps step={1} />

  <h1 class="text-2xl text-center p-2 mt-8 font-semibold">Lieferinformationen</h1>
  <form class="form-control space-y-4" action="/create-payment-intent" method="post">
    <input class="input input-bordered" type="email" placeholder="E-Mail" />
    <input class="input input-bordered" type="text" placeholder="Name Kind" id="" />
    <input class="input input-bordered" type="text" placeholder="Uhrzeit" id="" />
    <input class="input input-bordered" type="date" placeholder="Tag" id="" />
  </form>

  <a href="/checkout" class="mt-4 btn btn-primary">Chekout</a>
</main>

<Footer />
