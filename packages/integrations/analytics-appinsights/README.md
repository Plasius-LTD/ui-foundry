# @plasius/ui-foundry-analytics-appinsights

[![npm version](https://img.shields.io/npm/v/@plasius/ui-foundry-analytics-appinsights.svg)](https://www.npmjs.com/package/@plasius/ui-foundry-analytics-appinsights)
[![Build Status](https://img.shields.io/github/actions/workflow/status/Plasius-LTD/ui-foundry/ci.yml?branch=main&label=build&style=flat)](https://github.com/Plasius-LTD/ui-foundry/actions/workflows/ci.yml)
[![coverage](https://img.shields.io/codecov/c/github/Plasius-LTD/ui-foundry)](https://codecov.io/gh/Plasius-LTD/ui-foundry)
[![License](https://img.shields.io/github/license/Plasius-LTD/ui-foundry)](../../../LICENSE)
[![Code of Conduct](https://img.shields.io/badge/code%20of%20conduct-yes-blue.svg)](../../../CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security%20policy-yes-orange.svg)](../../../SECURITY.md)
[![Changelog](https://img.shields.io/badge/changelog-md-blue.svg)](./CHANGELOG.md)

> Lightweight adapter to connect **Azure Application Insights** with the `ui-foundry` analytics API.

Apache-2.0. ESM + CJS builds. TypeScript types included.

---

## ✨ What is this?

This package provides a **tiny adapter** between:

- The `AnalyticsAdapter` interface from [`@plasius/ui-foundry-core`](../ui-foundry-core)
- An **Application Insights client** from [`@microsoft/applicationinsights-web`](https://www.npmjs.com/package/@microsoft/applicationinsights-web)

The adapter lets you use `useAnalytics()` and `AnalyticsProvider` in your app without hard-coding the SDK.

**⚠️ Note:** This package does **not** install or configure Application Insights for you.  
The consuming application owns the SDK lifecycle (init, config, consent).  
This keeps `ui-foundry` bundles **lightweight and dependency-free**.

---

## 📦 Installation

```bash
# core + this adapter
npm install @plasius/ui-foundry-core @plasius/ui-foundry-analytics-appinsights

# plus Application Insights in your app
npm install @microsoft/applicationinsights-web
```

---

## 🚀 Usage

After your app obtains consent and initializes its client with
`loadAppInsights()`, wrap the checkout screen in this provider. Pass the
initialized client as `client` and the screen as `children`.

```tsx
import { useMemo, type ReactNode } from "react";
import { AnalyticsProvider } from "@plasius/ui-foundry-core";
import {
  createAppInsightsAdapter,
  type AppInsightsClient,
} from "@plasius/ui-foundry-analytics-appinsights";

export function CheckoutAnalytics({
  client,
  children,
}: {
  client: AppInsightsClient;
  children: ReactNode;
}) {
  const adapter = useMemo(() => createAppInsightsAdapter(client), [client]);
  return <AnalyticsProvider adapter={adapter}>{children}</AnalyticsProvider>;
}
```

**Tracking in a component:**

```tsx
import { useAnalytics } from "@plasius/ui-foundry-core";

export function CheckoutButton() {
  const { track } = useAnalytics();
  return (
    <button
      type="button"
      onClick={() =>
        track({ name: "checkout_clicked", props: { source: "header" } })
      }
    >
      Checkout
    </button>
  );
}
```

---

## 🧪 Testing

This package ships with **Vitest tests** using a fake App Insights client.  
You don’t need the real SDK to test integrations.

Run them locally with:

```bash
npm test -w @plasius/ui-foundry-analytics-appinsights
```

To inspect the event locally, use an in-memory client. This example records
one event without starting the SDK or contacting Azure.

```ts
import type { AnalyticsEvent } from "@plasius/ui-foundry-core";
import { createAppInsightsAdapter } from "@plasius/ui-foundry-analytics-appinsights";

export const events: AnalyticsEvent[] = [];
const adapter = createAppInsightsAdapter({
  trackEvent({ name }, props) {
    events.push({ name, props });
  },
});

adapter.track({ name: "demo", props: { source: "header" } });
```

---

## ⚡️ Why this package?

- **Lightweight**: no runtime dependencies.
- **Flexible**: app controls when/how App Insights loads.
- **Testable**: adapter can be unit-tested with a fake client.
- **Consistent API**: works with `AnalyticsProvider` + `useAnalytics` from `@plasius/ui-foundry-core`.

---

## 📜 License

APACHE 2.0 © [Plasius LTD](https://github.com/Plasius-LTD)
