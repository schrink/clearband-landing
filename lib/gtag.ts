// GA4 property shared with tangoxray.com; reports split the two sites by hostname.
export const GA_MEASUREMENT_ID = "G-JZK47H4TQQ"

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void

export function trackWaitlistSignup() {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag !== "function") return
  gtag("event", "waitlist_signup", { site: "clearbandai" })
}
