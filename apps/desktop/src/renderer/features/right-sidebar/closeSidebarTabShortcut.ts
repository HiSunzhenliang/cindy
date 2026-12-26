import { getActiveGlobalTabId, removeGlobalTab } from './globalTabs';
import { getDisplayedGlobalTabs } from './tabAvailability';
import { closeTab, getBucket } from './store';
import { isTabPinned } from './tabPins';

export function closeSidebarTabShortcut(
  sessionId: string,
  displayedTabId: string | null,
  onError: (error: unknown) => void,
): boolean {
  const globalId = getActiveGlobalTabId();
  if (globalId && getDisplayedGlobalTabs().some((tab) => tab.id === globalId)) {
    removeGlobalTab(globalId);
    return true;
  }
  const bucket = getBucket(sessionId);
  const tabId = bucket.activeTabId ?? bucket.tabs.find((tab) => tab.id === displayedTabId)?.id;
  if (!tabId) return false;
  if (!isTabPinned(sessionId, tabId)) void closeTab(sessionId, tabId).catch(onError);
  return true;
}
