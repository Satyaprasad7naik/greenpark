export async function trackServerEvent(
  eventName: string,
  options: {
    url: string;
    domain?: string;
    props?: Record<string, string | number | boolean>;
    ip?: string;
    userAgent?: string;
  },
): Promise<void> {
  const domain = options.domain ?? process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  if (!domain) {
    return;
  }

  try {
    await fetch("https://plausible.io/api/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": options.userAgent ?? "greenpark-server",
        ...(options.ip ? { "X-Forwarded-For": options.ip } : {}),
      },
      body: JSON.stringify({
        name: eventName,
        domain,
        url: options.url,
        props: options.props,
      }),
      cache: "no-store",
    });
  } catch {
    // Analytics should never block user-facing flows.
  }
}
