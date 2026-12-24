import { Localized, T } from "@/components/language-provider"
import { socialProfiles } from "@/lib/social-profiles"
import s from "./social-profile-links.module.css"

export function SocialProfileLinks() {
  return <Localized as="nav" aria-label="Marqués on social media" className={s.bar}>
    <div className={s.inner}>
      <span className={s.label}><T>Marqués on social media</T></span>
      <ul className={s.links}>
        {socialProfiles.map(profile => <li key={profile.platform}>
          <a href={profile.href} target="_blank" rel="noopener noreferrer" data-social-profile={profile.platform}>{profile.label}</a>
        </li>)}
      </ul>
    </div>
  </Localized>
}
