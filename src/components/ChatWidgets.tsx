'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { contact } from '@/data/company';
import { isCpadminPath } from '@/lib/isCpadminPath';
import styles from './ChatWidgets.module.scss';

const WHATSAPP_HREF = 'https://wa.me/918905817413';
const ZENDESK_SNIPPET_ID = 'ze-snippet';
const ZENDESK_SNIPPET_SRC =
  'https://static.zdassets.com/ekr/snippet.js?key=9214a0ea-d34d-43f8-ab51-a20b873ec7eb';

type ZendeskCommand = (...args: unknown[]) => void;

declare global {
  interface Window {
    zE?: ZendeskCommand;
    zEACLoaded?: boolean;
  }
}

function loadZendesk(): Promise<void> {
  if (typeof window.zE === 'function' && document.getElementById(ZENDESK_SNIPPET_ID)) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(ZENDESK_SNIPPET_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Zendesk failed to load')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = ZENDESK_SNIPPET_ID;
    script.async = true;
    script.src = ZENDESK_SNIPPET_SRC;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Zendesk failed to load'));
    document.body.appendChild(script);
  });
}

function runZendesk(command: string, action: string) {
  if (typeof window.zE !== 'function') return;
  try {
    window.zE(command, action);
  } catch {
    // Widget API may not be ready yet for this command.
  }
}

function whenZendeskReady(run: () => void) {
  if (typeof window.zE !== 'function') return;

  let done = false;
  const once = () => {
    if (done) return;
    done = true;
    run();
  };

  try {
    window.zE('messenger:on', 'ready', once);
  } catch {
    // Continue with the timeout fallback.
  }

  window.setTimeout(once, 0);
}

function setZendeskChatOpenClass(open: boolean) {
  document.body.classList.toggle('zendesk-chat-open', open);
}

function openZendeskChat() {
  whenZendeskReady(() => {
    setZendeskChatOpenClass(true);
    runZendesk('messenger', 'show');
    runZendesk('messenger', 'open');
  });
}

function closeZendeskChat() {
  whenZendeskReady(() => {
    runZendesk('messenger', 'close');
    // Re-hide so Zendesk’s launcher/greeting does not reappear next to ours.
    runZendesk('messenger', 'hide');
    setZendeskChatOpenClass(false);
  });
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
  const dismissed = useRef(false);
  const openedRef = useRef(false);
  const inviteRef = useRef(false);
  const launchRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    openedRef.current = opened;
    inviteRef.current = inviteVisible;
  }, [opened, inviteVisible]);

  useEffect(() => {
    let cancelled = false;
    const hideTimers: number[] = [];

    const keepZendeskHidden = () => {
      if (cancelled || openedRef.current) return;
      runZendesk('messenger', 'hide');
      setZendeskChatOpenClass(false);
    };

    loadZendesk()
      .then(() => {
        whenZendeskReady(() => {
          // Hide Zendesk’s own launcher + greeting so only our invite CTA shows.
          keepZendeskHidden();
          // Zendesk can re-show a proactive greeting after ready; re-hide briefly.
          [300, 1000, 2500, 5000, 8000].forEach((ms) => {
            hideTimers.push(window.setTimeout(keepZendeskHidden, ms));
          });
          try {
            // Keep our launcher icon in sync when the user closes Zendesk itself.
            window.zE?.('messenger:on', 'close', () => {
              setOpened(false);
              openedRef.current = false;
              keepZendeskHidden();
              setInviteVisible(!dismissed.current);
            });
            window.zE?.('messenger:on', 'open', () => {
              setOpened(true);
              openedRef.current = true;
              setZendeskChatOpenClass(true);
              setInviteVisible(false);
            });
          } catch {
            // Widget API may not expose these events yet.
          }
        });
      })
      .catch(() => {
        // The button retries the load when it is clicked.
      });

    return () => {
      cancelled = true;
      hideTimers.forEach((id) => window.clearTimeout(id));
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
        closeZendeskChat();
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
      await loadZendesk();
      openZendeskChat();
    } catch {
      setOpened(false);
    }
  };

  const closeChat = () => {
    setOpened(false);
    closeZendeskChat();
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
    </>
  );
}
