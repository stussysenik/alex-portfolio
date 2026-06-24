<template>
  <div>
    <!-- No-JS / pre-hydration safety: never leave reveal content hidden. -->
    <Head>
      <NoScript>
        <Style>.reveal{opacity:1 !important;transform:none !important;}</Style>
      </NoScript>
    </Head>
    <AmbientBackground />
    <NuxtPage />
    <!-- Cmd+K design devtool: dev-only, or ?devtools on a live preview. -->
    <Devtools />
  </div>
</template>
