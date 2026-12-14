'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { contact } from '@/data/company';
import { isCpadminPath } from '@/lib/isCpadminPath';
import styles from './ChatWidgets.module.scss';

const WHATSAPP_HREF = 'https://wa.me/918905817413';
const ZOHO_SCRIPT_ID = 'zsiqscript';
const ZOHO_SCRIPT_SRC =
  'https://salesiq.zohopublic.in/widget?wc=siq3c5948592b6db50b21f4519f259bac826c361afa0252531d1d6215ed9153f980848866669f127050c4ab801b4ab376db';

type ZohoVisibility = 'show' | 'hide';

type ZohoSalesIQ = {
  ready?: () => void;
  floatbutton?: { visible: (state: ZohoVisibility) => void };
  floatwindow?: {
    visible: (state: ZohoVisibility) => void;
    open?: (callback: () => void) => void;
    minimize?: (callback: () => void) => void;
  };
};

declare global {
  interface Window {
    $zoho?: {
      salesiq?: ZohoSalesIQ;
    };
  }
}

function salesiq(): ZohoSalesIQ {
  window.$zoho = window.$zoho || {};
  window.$zoho.salesiq = window.$zoho.salesiq || { ready() {} };
  return window.$zoho.salesiq;
}

function loadZoho(): Promise<void> {
  const widget = salesiq();
  if (document.getElementById(ZOHO_SCRIPT_ID) && widget.floatwindow) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const previousReady = widget.ready;
    widget.ready = () => {
      previousReady?.();
      resolve();
    };

    const existing = document.getElementById(ZOHO_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('error', () => reject(new Error('Zoho SalesIQ failed to load')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = ZOHO_SCRIPT_ID;
    script.defer = true;
    script.src = ZOHO_SCRIPT_SRC;
    script.onerror = () => reject(new Error('Zoho SalesIQ failed to load'));
    document.body.appendChild(script);
  });
}

function hideZohoLauncher() {
  try {
    salesiq().floatbutton?.visible('hide');
  } catch {
    // Widget API may not be ready yet for this command.
  }
}

function setZohoChatOpenClass(open: boolean) {
  document.body.classList.toggle('zoho-chat-open', open);
}

function openZohoChat() {
  try {
    hideZohoLauncher();
    salesiq().floatwindow?.visible('show');
    setZohoChatOpenClass(true);
  } catch {
    // Widget API may not be ready yet for this command.
  }
}

function closeZohoChat() {
  try {
    salesiq().floatwindow?.visible('hide');
    hideZohoLauncher();
    setZohoChatOpenClass(false);
  } catch {
    // Widget API may not be ready yet for this command.
  }
}

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1v-5ZM21 13h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-5ZM17 19c0 2-2 3-5 3" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function findZohoChatRect(): DOMRect | null {
  const selectors = [
    '.chat-iframe-wrap',
    '.zsiq-chat-frame',
    '#zsiqchatwnd',
    '#zs_chatwnd',
    'iframe[name="salesiq"]',
    'iframe[src*="salesiq"]',
    '[data-id="zsalesiq"] iframe',
  ];

  for (const selector of selectors) {
    const node = document.querySelector(selector);
    if (!node) continue;
    const target =
      (node instanceof HTMLElement &&
        (node.closest('.chat-iframe-wrap, #zsiqchatwnd, #zs_chatwnd') as HTMLElement | null)) ||
      (node.parentElement instanceof HTMLElement ? node.parentElement : node);
    if (!(target instanceof HTMLElement)) continue;
    const style = window.getComputedStyle(target);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) continue;
    const rect = target.getBoundingClientRect();
    // Full chat window or Trigger-opened message popup.
    if (rect.width >= 220 && rect.height >= 160) return rect;
  }

  return null;
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 11a6 6 0 0 0-6-6H8a6 6 0 0 0-5 9.3L2 18l4-1.2A6 6 0 0 0 8 17h3a6 6 0 0 0 6-6ZM18 8a6 6 0 0 1 3 10l1 3-3.6-1.1A6 6 0 0 1 15 20h-2a6 6 0 0 1-4-1.5M7 11h.01M10 11h.01M13 11h.01" />
    </svg>
  );
}

export function ChatWidgets() {
  const pathname = usePathname();
  const [opened, setOpened] = useState(false);
  const [inviteVisible, setInviteVisible] = useState(false);
  const [closePos, setClosePos] = useState<{ top: number; left: number } | null>(null);
  const [closeVisible, setCloseVisible] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const dismissed = useRef(false);
  const openedRef = useRef(false);
  const inviteRef = useRef(false);
  const launchRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    openedRef.current = opened;
    inviteRef.current = inviteVisible;
  }, [opened, inviteVisible]);

  useEffect(() => {
    if (!opened) {
      setCloseVisible(false);
      setClosePos(null);
      return;
    }

    let alive = true;
    const fallback = () => {
      const chatHeight = Math.min(560, Math.max(320, window.innerHeight - 100));
      const top = Math.max(8, window.innerHeight - 78 - chatHeight + 13);
      const left = Math.max(8, window.innerWidth - 28 - 39);
      setClosePos({ top, left });
    };
    const place = () => {
      if (!alive) return;
      const rect = findZohoChatRect();
      if (!rect) {
        fallback();
        return;
      }
      setClosePos({
        top: Math.max(8, rect.top + 13),
        left: Math.max(8, rect.right - 43),
      });
    };

    fallback();
    place();
    const showTimer = window.setTimeout(() => {
      if (alive) setCloseVisible(true);
    }, 400);
    const timers = [120, 400, 900, 1600].map((ms) => window.setTimeout(place, ms));
    window.addEventListener('resize', place);
    return () => {
      alive = false;
      window.clearTimeout(showTimer);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', place);
    };
  }, [opened]);

  useEffect(() => {
    let cancelled = false;
    const hideTimers: number[] = [];

    const markChatOpened = () => {
      if (cancelled) return;
      openedRef.current = true;
      setOpened(true);
      setInviteVisible(false);
      hideZohoLauncher();
      setZohoChatOpenClass(true);
    };

    const markChatClosed = () => {
      if (cancelled) return;
      openedRef.current = false;
      setOpened(false);
      hideZohoLauncher();
      setZohoChatOpenClass(false);
      setInviteVisible(!dismissed.current);
    };

    const keepZohoLauncherHidden = () => {
      if (cancelled || openedRef.current) return;
      hideZohoLauncher();
      setZohoChatOpenClass(false);
    };

    // Triggers can open Zoho without our launch button — sync close UI when the chat frame appears.
    let syncScheduled = false;
    const syncFromDom = () => {
      if (cancelled || syncScheduled) return;
      syncScheduled = true;
      window.requestAnimationFrame(() => {
        syncScheduled = false;
        if (cancelled) return;
        if (findZohoChatRect() && !openedRef.current) markChatOpened();
      });
    };

    loadZoho()
      .then(() => {
        if (cancelled) return;
        // Hide Zoho’s own launcher so only our invite CTA shows.
        keepZohoLauncherHidden();
        [300, 1000, 2500, 5000, 8000].forEach((ms) => {
          hideTimers.push(window.setTimeout(keepZohoLauncherHidden, ms));
        });
        try {
          // Covers visitor click and many Trigger-driven opens.
          salesiq().floatwindow?.open?.(() => {
            markChatOpened();
          });
          salesiq().floatwindow?.minimize?.(() => {
            markChatClosed();
          });
        } catch {
          // Widget API may not expose this event yet.
        }
        syncFromDom();
      })
      .catch(() => {
        // The button retries the load when it is clicked.
      });

    const pollId = window.setInterval(syncFromDom, 700);
    const observer = new MutationObserver(syncFromDom);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      hideTimers.forEach((id) => window.clearTimeout(id));
      window.clearInterval(pollId);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed.current && !openedRef.current) setInviteVisible(true);
    }, 5000);

    const onResize = () => {
      if (!dismissed.current && !openedRef.current) setInviteVisible(true);
    };

    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (openedRef.current) {
        setOpened(false);
        closeZohoChat();
        setInviteVisible(!dismissed.current);
        launchRef.current?.focus();
        return;
      }
      if (inviteRef.current) {
        dismissed.current = true;
        setInviteVisible(false);
        launchRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const openChat = async () => {
    setOpened(true);
    setInviteVisible(false);
    try {
      await loadZoho();
      openZohoChat();
    } catch {
      setOpened(false);
    }
  };

  const closeChat = () => {
    setOpened(false);
    closeZohoChat();
    setInviteVisible(!dismissed.current);
    launchRef.current?.focus();
  };

  const dismissInvite = () => {
    dismissed.current = true;
    setInviteVisible(false);
    launchRef.current?.focus();
  };

  if (isCpadminPath(pathname)) return null;

  return (
    <>
      <div className={styles.quickContact} role="group" aria-label="Quick contact">
        <a className={styles.whatsapp} href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)">
          <Image src="/images/life/whatsapp.svg" alt="" width={23} height={23} />
        </a>
        <a className={styles.email} href={`mailto:${contact.email}`} aria-label="Email MyCloudPulse">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </a>
      </div>

      <div className={opened ? `${styles.widget} ${styles.open}` : styles.widget}>
        <aside className={styles.invite} aria-label="Project consultation invitation" hidden={!inviteVisible}>
          <button type="button" className={styles.dismiss} aria-label="Dismiss invitation" onClick={dismissInvite}>
            <CrossIcon />
          </button>
          <div className={styles.intro}>
            <div className={styles.avatar}>
              <HeadsetIcon />
            </div>
            <div>
              <h2>Have a project in mind? 👋</h2>
              <p>Let&apos;s turn your ideas into reality.</p>
            </div>
          </div>
          <button className={styles.primary} type="button" onClick={openChat}>
            Let&apos;s Talk <ArrowIcon />
          </button>
        </aside>

        <button
          ref={launchRef}
          className={styles.launch}
          type="button"
          aria-label={opened ? 'Close chat' : 'Open chat'}
          aria-expanded={opened}
          onClick={() => (opened ? closeChat() : openChat())}
        >
          <span className={styles.chatIcon}>
            <ChatIcon />
          </span>
          <span className={styles.closeIcon}>
            <CrossIcon />
          </span>
        </button>
      </div>

      {portalReady && opened && closePos
        ? createPortal(
            <button
              type="button"
              className={`${styles.chatClose}${closeVisible ? ` ${styles.visible}` : ''}`}
              aria-label="Close chat"
              onClick={closeChat}
              style={{ top: closePos.top, left: closePos.left }}
            >
              <CrossIcon />
            </button>,
            document.body,
          )
        : null}
    </>
  );
}
