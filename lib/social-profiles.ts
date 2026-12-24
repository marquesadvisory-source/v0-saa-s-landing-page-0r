// Verified corporate accounts only. Personal profiles are not organization identities.
export const socialProfiles = [
  { platform: "facebook", label: "Facebook", href: "https://facebook.com/108599365352621" },
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/marquesadvisory/" },
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/marquescr/" },
  { platform: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/marquesadvisory/" },
] as const
export type SocialPlatform = typeof socialProfiles[number]["platform"]
export function isSocialPlatform(value: unknown): value is SocialPlatform {
  return socialProfiles.some(profile => profile.platform === value)
}
