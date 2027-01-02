<script lang="ts">
  import "../app.css";
  import type { LayoutProps } from "./$types";
  import ApplicationObserver from "$lib/components/application-observer.svelte";
  import { assistantAvailability } from "$lib/stores/assistant-availability.svelte";
  import MobileNavigation from "$lib/components/mobile-navigation.svelte";
  import { IsMobile } from "$lib/hooks/is-mobile.svelte";
  import AppSidebar from "$lib/components/app-sidebar.svelte";
  import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
  } from "$lib/components/ui/sidebar/index.js";
  import { Toaster } from "$lib/components/ui/sonner/index.js";
  import SmoothButton from "$lib/components/smooth-button.svelte";
  import SaveButton from "$lib/components/save-button.svelte";
  import { Separator } from "$lib/components/ui/separator/index.js";
  import ViewToggle from "$lib/components/view-toggle.svelte";
  import { setContextClient } from "@urql/svelte";
  import { createGraphQLConnection } from "$lib/graphql/client";
  import { installAppRecovery, setGraphQLConnectionContext } from "$lib/graphql/app-recovery";
  import { waitForStartup } from "$lib/graphql/startup";
  import { nextRoute } from "$lib/auth-gate";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { auth } from "$lib/stores/auth.svelte";
  import { me } from "$lib/stores/me.svelte";
  import { alarmsStore } from "$lib/stores/alarms.svelte";
  import { maintenanceStore } from "$lib/stores/maintenance.svelte";
  import { deviceStore } from "$lib/stores/devices";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { groupsStore } from "$lib/stores/groups.svelte";
  import { scenesStore } from "$lib/stores/scenes.svelte";
  import { automationsStore } from "$lib/stores/automations.svelte";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import { webhooksStore } from "$lib/stores/webhooks.svelte";
  import { cleaningStore } from "$lib/stores/cleaning.svelte";
  import { floorplanStore } from "$lib/stores/floorplan.svelte";
  import { localizedNamesStore } from "$lib/stores/localized-names.svelte";
  import { prepareGuestDashboard } from "$lib/guest-dashboard";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import { onMount, onDestroy, type Component } from "svelte";
  import { SvelteMap } from "svelte/reactivity";
  import { dismissPopovers } from "$lib/popover-guard";
  import { afterNavigate, goto, onNavigate } from "$app/navigation";
  import DashboardPage from "$lib/components/dashboard-page.svelte";
  import GuestSessionGuard from "$lib/components/guest-session-guard.svelte";
  import LanguageSelect from "$lib/components/language-select.svelte";
  import { page } from "$app/stores";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { languageFromGraphQL, languageToGraphQL } from "$lib/i18n/graphql-language";
  import type { Language } from "$lib/i18n/messages";
  import { graphql } from "$lib/gql";
  import { sessionTeardown } from "$lib/session";
  import { Loader2, LogOut } from "@lucide/svelte";
  import { toast } from "svelte-sonner";

  const isMobile = new IsMobile();
  const CURRENT_GUEST = graphql(`
    query LayoutCurrentGuest {
      currentGuest {
        id
        language
      }
    }
  `);

  const GUEST_AUTO_LOGIN = graphql(`
    mutation LayoutGuestAutoLogin($name: String!) {
      guestLogin(name: $name) {
        token
        guest {
          id
          language
        }
      }
    }
  `);

  const UPDATE_CURRENT_GUEST_LANGUAGE = graphql(`
    mutation LayoutUpdateCurrentGuestLanguage($language: Language!) {
      updateCurrentGuestLanguage(language: $language) {
        id
        language
      }
    }
  `);

  let reconciliationRunning = false;
  let reconciliationQueued = false;

  async function reconcileAppState() {
    if (!auth.isAuthenticated()) return;
    if (reconciliationRunning) {
      reconciliationQueued = true;
      return;
    }

    reconciliationRunning = true;
    try {
      do {
        reconciliationQueued = false;
        const dashboardRefreshes = [
          deviceStore.refresh(client),
          roomsStore.refresh(client),
          groupsStore.refresh(client),
          scenesStore.refresh(client),
          auth.isGuest()
            ? localizedNamesStore.refreshDashboard(client)
            : localizedNamesStore.refresh(client),
        ];
        await Promise.allSettled(
          auth.isGuest()
            ? dashboardRefreshes
            : [
                ...dashboardRefreshes,
                assistantAvailability.refresh(client),
                me.refresh(client),
                automationsStore.refresh(client),
                effectsStore.refresh(client),
                webhooksStore.refresh(client),
                floorplanStore.refresh(client),
                cleaningStore.refresh(client),
                alarmsStore.refresh(client),
                maintenanceStore.refresh(),
              ],
        );
      } while (reconciliationQueued && auth.isAuthenticated());
    } finally {
      reconciliationRunning = false;
    }
  }

  const connection = createGraphQLConnection();
  const client = connection.client;
  setContextClient(client);
  setGraphQLConnectionContext(connection);
  const stopRecoveryReconciliation = connection.onRecovered(() => {
    void reconcileAppState();
  });

  let { children, data }: LayoutProps = $props();

  // Routes that render full-screen without the sidebar chrome. /login takes
  // credentials; /setup creates the initial user on first run;
  // /change-password-required is the forced first-login password change form
  // (authenticated, but the user can't reach the rest of the app until done).
  const PUBLIC_ROUTES = ["/login", "/setup", "/change-password-required"];

  let ready = $state(false);
  let gateError = $state(false);
  let gateRunning = $state(false);
  const loader = delayedLoading(() => !ready, 1000);
  const gateAbortController = new AbortController();

  let dashboardVisited = $state(false);
  const visitedPages = new SvelteMap<string, Component<{ visible: boolean }>>();
  const activePath = $derived($page.url.pathname);
  let dashboardWorkstation = $state(false);
  const workstationActive = $derived(activePath === "/" && dashboardWorkstation);
  const assistantActive = $derived(activePath === "/assistant");
  $effect(() => {
    if (activePath === "/") dashboardVisited = true;
    // Route data can arrive before the page store publishes the destination URL.
    if (data.keptPage) visitedPages.set(data.keptPage.path, data.keptPage.component);
  });

  let menuScroll: { userId: string; x: number; y: number } | null = null;

  onNavigate(({ from, to }) => {
    if (from?.url.pathname === "/menu" && to?.url.pathname !== "/menu") {
      menuScroll = auth.user
        ? { userId: auth.user.id, x: window.scrollX, y: window.scrollY }
        : null;
    }
    const routeChanged = from?.url.pathname !== to?.url.pathname;
    if (routeChanged || from?.url.searchParams.get("edit") !== to?.url.searchParams.get("edit")) {
      dismissPopovers();
    }
    if (routeChanged) pageHeader.reset();
  });

  async function gate() {
    if (gateRunning) return;
    gateRunning = true;
    gateError = false;
    try {
      const autoGuestName = $page.url.searchParams.get("name")?.trim() ?? "";
      const wantsGuestAutoLogin =
        $page.url.pathname === "/login" &&
        $page.url.searchParams.get("mode") === "guest" &&
        $page.url.searchParams.get("auto") === "1" &&
        autoGuestName.length > 0;
      const loadUser = auth.isAuthenticated() && !auth.isGuest() && !wantsGuestAutoLogin;
      const { hasInitialUser, user, names } = await waitForStartup(client, {
        loadUser,
        signal: gateAbortController.signal,
      });
      if (loadUser && !user) sessionTeardown();
      if (user && auth.isAuthenticated()) {
        me.apply(user);
        if (names) localizedNamesStore.apply(names);
      }

      let guestBootstrapped = false;
      if (hasInitialUser && wantsGuestAutoLogin) {
        if (auth.isAuthenticated()) sessionTeardown();
        const result = await client.mutation(GUEST_AUTO_LOGIN, { name: autoGuestName }).toPromise();
        if (result.data?.guestLogin) {
          auth.setToken(result.data.guestLogin.token);
          locale.setLanguage(languageFromGraphQL(result.data.guestLogin.guest.language));
          await prepareGuestDashboard(client);
          guestBootstrapped = true;
          await goto("/", { replaceState: true });
        } else {
          if (result.error) console.error(result.error);
          const params = new URLSearchParams({
            mode: "guest",
            name: autoGuestName,
            reason: "unavailable",
          });
          await goto(`/login?${params.toString()}`, { replaceState: true });
        }
      }
      const isAuthenticated = hasInitialUser && auth.isAuthenticated();

      if (isAuthenticated && auth.isGuest()) {
        if (!guestBootstrapped) {
          const result = await client
            .query(CURRENT_GUEST, {}, { requestPolicy: "network-only" })
            .toPromise();
          if (!result.data?.currentGuest) {
            sessionTeardown();
            await goto("/login?mode=guest&reason=unavailable", { replaceState: true });
            ready = true;
            return;
          }
          locale.setLanguage(languageFromGraphQL(result.data.currentGuest.language));
          await prepareGuestDashboard(client);
        }
      }
      if (isAuthenticated && !auth.isGuest()) void assistantAvailability.refresh(client);

      const target = nextRoute({
        pathname: $page.url.pathname,
        hasInitialUser,
        isAuthenticated,
        isGuest: auth.isGuest(),
        mustChangePassword: me.user?.mustChangePassword ?? false,
      });
      if (target) await goto(target, { replaceState: true });
      ready = true;
    } catch {
      if (!gateAbortController.signal.aborted) gateError = true;
    } finally {
      gateRunning = false;
    }
  }

  let uninstallAppRecovery: (() => void) | null = null;

  onMount(() => {
    uninstallAppRecovery = installAppRecovery(
      connection,
      () =>
        ready &&
        auth.isAuthenticated() &&
        !PUBLIC_ROUTES.some((r) => $page.url.pathname.startsWith(r)),
    );
    void gate();
  });

  $effect(() => {
    if (
      ready &&
      !PUBLIC_ROUTES.some((r) => $page.url.pathname.startsWith(r)) &&
      auth.isAuthenticated()
    ) {
      void deviceStore.start(client);
      void roomsStore.start(client);
      void groupsStore.start(client);
      void scenesStore.start(client);
      if (!auth.isGuest()) {
        alarmsStore.start(client);
        maintenanceStore.start(client);
        void automationsStore.start(client);
        void webhooksStore.start(client);
        void effectsStore.start(client);
        void floorplanStore.start(client);
        void cleaningStore.start(client);
        if (!me.user) void me.refresh(client);
      }
    }
  });

  afterNavigate(({ from, to, type }) => {
    if (
      menuScroll &&
      menuScroll.userId === auth.user?.id &&
      from &&
      from.url.pathname !== "/menu" &&
      to?.url.pathname === "/menu" &&
      !to.url.hash &&
      (type === "link" || type === "goto")
    ) {
      window.scrollTo({ left: menuScroll.x, top: menuScroll.y, behavior: "instant" });
    }
    const pathname = $page.url.pathname;
    if (
      !ready ||
      PUBLIC_ROUTES.some((route) => pathname.startsWith(route)) ||
      auth.isAuthenticated()
    ) {
      return;
    }
    void goto(auth.isGuest() ? "/login?mode=guest&reason=unavailable" : "/login", {
      replaceState: true,
    });
  });

  async function guestLogout() {
    sessionTeardown();
    await goto("/login?mode=guest", { replaceState: true });
  }

  async function setGuestLanguage(language: Language) {
    const previous = locale.currentLanguage;
    if (language === previous) return;
    locale.setLanguage(language);
    const result = await client
      .mutation(UPDATE_CURRENT_GUEST_LANGUAGE, { language: languageToGraphQL(language) })
      .toPromise();
    if (result.error || !result.data?.updateCurrentGuestLanguage) {
      if (result.error) console.error(result.error);
      locale.setLanguage(previous);
      toast.error(m.profile_language_update_failed({}, locale.messageOptions()));
    }
  }

  onDestroy(() => {
    gateAbortController.abort();
    uninstallAppRecovery?.();
    stopRecoveryReconciliation();
    alarmsStore.stop();
    maintenanceStore.stop();
    deviceStore.stop();
    roomsStore.stop();
    groupsStore.stop();
    scenesStore.stop();
    automationsStore.stop();
    webhooksStore.stop();
    effectsStore.stop();
    floorplanStore.stop();
    cleaningStore.stop();
    localizedNamesStore.clear();
  });
</script>

<svelte:head>
  <title>{pageHeader.title}</title>
</svelte:head>

{#if !ready}
  {#if gateError}
    <div
      class="flex h-screen flex-col items-center justify-center gap-3 text-sm text-muted-foreground"
    >
      <span>{m.common_error_server_unreachable({}, locale.messageOptions())}</span>
      <SmoothButton
        label={m.common_try_again({}, locale.messageOptions())}
        variant="outline"
        size="sm"
        onclick={gate}
      />
    </div>
  {:else if loader.visible}
    <div class="flex h-screen items-center justify-center">
      <Loader2
        class="size-5 animate-spin text-muted-foreground"
        aria-label={m.common_loading({}, locale.messageOptions())}
      />
    </div>
  {/if}
{:else if PUBLIC_ROUTES.some((r) => $page.url.pathname.startsWith(r))}
  {@render children()}
{:else if !auth.isAuthenticated()}
  <div class="min-h-screen bg-background"></div>
{:else if auth.isGuest()}
  <GuestSessionGuard />
  <ApplicationObserver
    onchange={() => {
      void reconcileAppState();
    }}
  />
  <div
    class="flex min-h-screen flex-col bg-background {dashboardWorkstation
      ? 'h-dvh overflow-hidden'
      : ''}"
  >
    <main
      class="min-w-0 flex-1 p-6 {dashboardWorkstation
        ? 'flex min-h-0 flex-col overflow-hidden'
        : ''}"
    >
      <DashboardPage
        visible={true}
        guest={true}
        onworkstationchange={(value) => (dashboardWorkstation = value)}
      />
      <div class="mx-auto mt-6 flex max-w-3xl shrink-0 justify-center gap-2">
        <LanguageSelect
          value={locale.currentLanguage}
          onchange={(language) => void setGuestLanguage(language)}
          variant="ghost"
          size="sm"
          class="bg-transparent dark:bg-transparent"
        />
        <span aria-hidden="true" class="self-center text-muted-foreground">·</span>
        <SmoothButton
          label={m.guest_logout({}, locale.messageOptions())}
          icon={LogOut}
          variant="ghost"
          size="sm"
          onclick={guestLogout}
        />
      </div>
    </main>
  </div>
{:else}
  <ApplicationObserver
    onchange={() => {
      void reconcileAppState();
    }}
  />
  <SidebarProvider
    class="authenticated-shell {assistantActive ? 'h-dvh min-h-0 overflow-hidden' : ''}"
  >
    {#if !isMobile.current}
      <AppSidebar />
    {/if}
    <MobileNavigation />
    <SidebarInset
      class="min-w-0 {assistantActive
        ? 'h-full min-h-0 overflow-hidden'
        : workstationActive
          ? 'h-dvh overflow-hidden'
          : ''}"
    >
      {#if !isMobile.current || activePath !== "/"}
        <header class="app-header flex h-12 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1 hidden shrink-0 md:inline-flex" />
          <div class="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
            {#each pageHeader.breadcrumbs as crumb, i}
              {#if i > 0}
                <span class="shrink-0 text-sm text-muted-foreground">/</span>
              {/if}
              {#if crumb.href}
                <a
                  href={crumb.href}
                  class="truncate text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >{crumb.label}</a
                >
              {:else if crumb.onclick}
                <button
                  type="button"
                  onclick={crumb.onclick}
                  class="truncate text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >{crumb.label}</button
                >
              {:else}
                <h1 class="truncate text-sm font-semibold">{crumb.label}</h1>
              {/if}
            {/each}
          </div>
          {#if pageHeader.viewToggle || pageHeader.actions.length > 0}
            <div class="flex shrink-0 items-center gap-2">
              {#if pageHeader.viewToggle}
                <ViewToggle
                  value={pageHeader.viewToggle.value}
                  onchange={pageHeader.viewToggle.onchange}
                />
              {/if}
              {#each pageHeader.actions as action, index (action.label)}
                {#if pageHeader.separatesActions(index)}
                  <Separator
                    orientation="vertical"
                    class="mx-1 bg-foreground/25 data-[orientation=vertical]:h-5 md:mx-2"
                  />
                {/if}
                {#if action.saving !== undefined}
                  <SaveButton
                    saving={action.saving}
                    disabled={action.disabled ?? false}
                    onclick={action.onclick}
                    hideLabelOnMobile={action.hideLabelOnMobile ?? false}
                  />
                {:else}
                  <SmoothButton
                    label={action.label}
                    mobileLabel={action.mobileLabel}
                    icon={action.icon}
                    iconClass={action.iconClass ?? ""}
                    variant={action.variant ?? "default"}
                    disabled={action.disabled ?? false}
                    onclick={action.onclick}
                    href={action.href}
                    target={action.target}
                    hideLabelOnMobile={action.hideLabelOnMobile ?? false}
                  />
                {/if}
              {/each}
            </div>
          {/if}
        </header>
      {/if}
      <main
        class:mobile-dashboard={isMobile.current && activePath === "/"}
        class="app-content min-w-0 flex-1 p-4 md:p-6 {assistantActive
          ? 'flex min-h-0 flex-col overflow-hidden'
          : workstationActive
            ? 'min-h-0 overflow-hidden'
            : ''}"
      >
        {#if dashboardVisited}
          <div hidden={activePath !== "/"} class={workstationActive ? "h-full min-h-0" : undefined}>
            <DashboardPage
              visible={activePath === "/"}
              onworkstationchange={(value) => (dashboardWorkstation = value)}
            />
          </div>
        {/if}
        {#each visitedPages as [path, Page] (path)}
          <div hidden={activePath !== path}>
            <Page visible={activePath === path} />
          </div>
        {/each}
        {@render children()}
      </main>
    </SidebarInset>
  </SidebarProvider>
{/if}

<Toaster
  richColors
  closeButton
  position="bottom-right"
  mobileOffset={isMobile.current &&
  ready &&
  auth.isAuthenticated() &&
  !auth.isGuest() &&
  !PUBLIC_ROUTES.some((r) => $page.url.pathname.startsWith(r))
    ? { bottom: "calc(64px + env(safe-area-inset-bottom, 0px) + 16px)" }
    : "16px"}
/>
