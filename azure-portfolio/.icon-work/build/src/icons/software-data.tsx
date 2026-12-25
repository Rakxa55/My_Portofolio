import { createIcon } from "../create-icon"

/** Software & Data */
export const SoftwareDataIcon = createIcon("SoftwareDataIcon", () => (
  <>
    <rect x="3" y="3" width="18" height="14" rx="2" stroke="none" style={{ fill: "var(--gms-body, currentColor)", fillOpacity: "var(--gms-body-opacity, 0.35)" }} />
    <rect x="5" y="5" width="14" height="10" rx="1.5" stroke="none" style={{ fill: "var(--gms-body, currentColor)", fillOpacity: "var(--gms-body-opacity, 0.35)" }} />
    <path d="M7 9h10M7 12h7M7 15h5" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--gms-detail, currentColor)", strokeOpacity: "var(--gms-detail-opacity, 1)" }} />
    <circle cx="18" cy="10" r="2" stroke="none" style={{ fill: "var(--gms-detail, currentColor)", fillOpacity: "var(--gms-detail-opacity, 1)" }} />
    <path d="M17 10a2 2 0 0 1 0 4M18 9a2 2 0 0 0 0 2" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--gms-detail, currentColor)", strokeOpacity: "var(--gms-detail-opacity, 1)" }} />
    <rect x="5" y="18" width="5" height="3" rx="0.8" stroke="none" style={{ fill: "var(--gms-detail, currentColor)", fillOpacity: "var(--gms-detail-opacity, 1)" }} />
    <rect x="11" y="18" width="5" height="3" rx="0.8" stroke="none" style={{ fill: "var(--gms-detail, currentColor)", fillOpacity: "var(--gms-detail-opacity, 1)" }} />
    <rect x="17" y="18" width="3" height="3" rx="0.5" stroke="none" style={{ fill: "var(--gms-detail, currentColor)", fillOpacity: "var(--gms-detail-opacity, 1)" }} />
  </>
))

export default SoftwareDataIcon
