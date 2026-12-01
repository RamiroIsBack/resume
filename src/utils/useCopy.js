import { currentContent } from "../data/people";
import { resolveCauceLink } from "./cauceUrl";

const withCauceLinks = item => ({ ...item, url: resolveCauceLink(item.url), ctaLink: resolveCauceLink(item.ctaLink) });
const byPriority = (a, b) => a.priority - b.priority;

// The page's person never changes while it is open, so the content is resolved once.
const c = currentContent();
const copy = {
  profile: c.profile,
  copyList: c.copyList,
  copyLoaded: true,
  isLoading: false,
  error: null,
  servicesList: (c.servicesList || []).map(withCauceLinks),
  timeLineList: c.timeLineList || [],
  timeLineRows: c.timeLineRows || null,
  footerList: c.footerList || [],
  talksList: c.talksList || [],
  worksList: [...(c.worksList || [])].sort(byPriority).map(withCauceLinks),
  aiProjectsList: [...(c.aiProjectsList || [])].sort(byPriority).map(withCauceLinks),
  collaboratorsList: c.collaboratorsList || [],
};

export function useCopy() {
  return copy;
}
