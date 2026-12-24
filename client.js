window.__ModuleLoader__.load({
  id: 'dsh-quota-info',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'quota-info';
    const REFRESH_INTERVAL_MS = 60000;

    const EN = {
      'chip.label': 'Balance',
      'chip.openTitle': 'Open account balance',
      'chip.openWithAmount': 'Open account balance · {amount}',
      'chip.signedOut': 'Sign in to view',
      'chip.loading': 'Loading…',
      'chip.unavailable': 'Unavailable',
      'chip.noBalance': 'No balance yet',
      'dialog.close': 'Close',
      'dialog.title': 'Account balance',
      'dialog.subtitle': 'DeepSeek account wallets',
      'dialog.loadingTitle': 'Loading your balance',
      'dialog.loadingBody': 'Reading the wallets linked to your DeepSeek account.',
      'dialog.errorTitle': 'Balance unavailable',
      'dialog.errorBody': 'Could not read your balance right now. Check your connection and try again.',
      'dialog.unavailableTitle': 'Balance not available',
      'dialog.unavailableBody': 'The account did not return a balance. You can still open usage details or try again.',
      'dialog.accountErrorTitle': 'Account unavailable',
      'dialog.accountErrorBody': 'Could not reach your DeepSeek account. Check your connection and try again.',
      'dialog.signedOutTitle': 'Sign in to view your balance',
      'dialog.signedOutBody': 'Sign in to your DeepSeek account to see your wallet balance here.',
      'dialog.signIn': 'Sign in',
      'dialog.signInHint': 'Open Settings → Account to sign in. Your balance will appear here automatically.',
      'dialog.primary': 'Available balance',
      'dialog.bonus': 'Bonus balance',
      'dialog.noMain': 'No main wallet balance',
      'dialog.emptyTitle': 'No wallet balance yet',
      'dialog.emptyBody': 'No main or bonus wallet balance is available for this account.',
      'dialog.usage': 'Usage details',
      'dialog.topUp': 'Top up',
      'dialog.refresh': 'Refresh',
      'dialog.refreshing': 'Refreshing…',
      'dialog.updated': 'Updated {time}',
      'dialog.stale': 'Couldn’t refresh. Showing the last balance read at {time}.',
      'dialog.retry': 'Try again',
      'currency.CNY': 'Chinese yuan',
      'currency.USD': 'US dollar',
    };

    const ZH = {
      'chip.label': '额度',
      'chip.openTitle': '查看额度信息',
      'chip.openWithAmount': '查看额度信息 · 当前余额 {amount}',
      'chip.signedOut': '登录查看',
      'chip.loading': '读取中…',
      'chip.unavailable': '暂不可用',
      'chip.noBalance': '暂无余额',
      'dialog.close': '关闭',
      'dialog.title': '额度信息',
      'dialog.subtitle': 'DeepSeek 账户钱包',
      'dialog.loadingTitle': '正在读取额度',
      'dialog.loadingBody': '正在从 DeepSeek 账户读取钱包余额。',
      'dialog.errorTitle': '暂时无法读取额度',
      'dialog.errorBody': '无法读取余额，请检查网络后重试。',
      'dialog.unavailableTitle': '余额暂不可用',
      'dialog.unavailableBody': '账户暂未返回余额，你仍可查看用量明细或稍后重试。',
      'dialog.accountErrorTitle': '账户暂不可用',
      'dialog.accountErrorBody': '暂时无法获取 DeepSeek 账户状态，请检查网络后重试。',
      'dialog.signedOutTitle': '登录后查看额度',
      'dialog.signedOutBody': '登录 DeepSeek 账户后，即可在这里查看钱包余额。',
      'dialog.signIn': '去登录',
      'dialog.signInHint': '请在设置 → 账户中登录，余额会自动显示在这里。',
      'dialog.primary': '可用余额',
      'dialog.bonus': '赠送余额',
      'dialog.noMain': '暂无可用主余额',
      'dialog.emptyTitle': '暂无钱包余额',
      'dialog.emptyBody': '当前账户没有可显示的主余额或赠送余额。',
      'dialog.usage': '查看用量明细',
      'dialog.topUp': '去充值',
      'dialog.refresh': '刷新',
      'dialog.refreshing': '刷新中…',
      'dialog.updated': '更新于 {time}',
      'dialog.stale': '本次刷新失败，显示的是 {time} 读取的余额。',
      'dialog.retry': '重试',
      'currency.CNY': '人民币',
      'currency.USD': '美元',
    };

    const CSS = `
.dsh-quota-info-root { display: flex; width: 100%; min-width: 0; justify-content: center; }
.dsh-quota-info-trigger {
  box-sizing: border-box; display: flex; align-items: center; gap: 8px;
  width: 100%; height: 44px; min-width: 0; padding: 6px 10px 6px 8px;
  border: 1px solid transparent; border-radius: 12px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; line-height: 22px;
  text-align: left; cursor: pointer; -webkit-app-region: no-drag;
  transition: background-color 120ms ease, border-color 120ms ease;
}
.dsh-quota-info-trigger:hover { background: var(--dsw-alias-bg-layer-2); background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }
.dsh-quota-info-trigger:active { background: color-mix(in srgb, var(--dsw-alias-label-primary) 11%, transparent); }
.dsh-quota-info-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dsh-quota-info-trigger[data-rail="true"] { width: 36px; height: 36px; padding: 0; justify-content: center; gap: 0; }
.dsh-quota-info-leading {
  flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsh-quota-info-label { flex: none; font-weight: 500; white-space: nowrap; }
.dsh-quota-info-amount {
  min-width: 0; margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -0.01em;
}
.dsh-quota-info-trigger[data-tone="muted"] .dsh-quota-info-amount { color: var(--dsw-alias-label-secondary); font-size: 13px; font-weight: 500; letter-spacing: 0; }
.dsh-quota-info-trigger[data-tone="loading"] .dsh-quota-info-amount { color: var(--dsw-alias-label-secondary); font-size: 13px; font-weight: 500; letter-spacing: 0; animation: dsh-quota-info-pulse 1.5s ease-in-out infinite; }
.dsh-quota-info-trigger[data-tone="error"] .dsh-quota-info-amount { color: var(--dsw-alias-state-error-primary); font-size: 13px; font-weight: 500; letter-spacing: 0; }
.dsh-quota-info-chevron { flex: none; display: inline-flex; opacity: 0.55; }
.dsh-quota-info-trigger[data-rail="true"] .dsh-quota-info-label,
.dsh-quota-info-trigger[data-rail="true"] .dsh-quota-info-amount,
.dsh-quota-info-trigger[data-rail="true"] .dsh-quota-info-chevron { display: none; }

.dsh-quota-info-backdrop {
  position: fixed; inset: 0; z-index: 1000; box-sizing: border-box; pointer-events: auto;
  display: flex; align-items: center; justify-content: center; padding: 32px 20px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
  -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
  animation: dsh-quota-info-fade 140ms ease-out;
}
.dsh-quota-info-panel {
  box-sizing: border-box; width: min(100%, 432px); max-height: calc(100vh - 64px); overflow-y: auto;
  display: flex; flex-direction: column; outline: none;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 20px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 24px 64px color-mix(in srgb, var(--dsw-alias-bg-base) 55%, var(--dsw-alias-label-primary) 7%);
  animation: dsh-quota-info-rise 170ms ease-out;
}
.dsh-quota-info-panel:focus { outline: none; }
.dsh-quota-info-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 24px 24px 0; }
.dsh-quota-info-heading { display: flex; align-items: center; gap: 12px; min-width: 0; }
.dsh-quota-info-mark {
  flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsh-quota-info-heading-copy { min-width: 0; }
.dsh-quota-info-title { margin: 0; font-size: 19px; line-height: 26px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.dsh-quota-info-subtitle { margin: 2px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dsh-quota-info-close {
  flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; margin: -2px -6px 0 0; padding: 0;
  border: 0; border-radius: 10px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
}
.dsh-quota-info-close:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); color: var(--dsw-alias-label-primary); }
.dsh-quota-info-close:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dsh-quota-info-body {
  box-sizing: border-box; display: flex; flex-direction: column; justify-content: center;
  min-height: 206px; padding: 22px 24px;
}
.dsh-quota-info-state {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 6px 0; text-align: center;
}
.dsh-quota-info-state-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; border-radius: 14px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
}
.dsh-quota-info-state-icon[data-kind="error"] { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.dsh-quota-info-state-icon[data-kind="warn"] { color: var(--dsw-alias-state-warn-primary); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent); }
.dsh-quota-info-state-title { margin: 14px 0 0; font-size: 16px; line-height: 24px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.dsh-quota-info-state-text { max-width: 310px; margin: 6px 0 0; font-size: 13px; line-height: 21px; color: var(--dsw-alias-label-secondary); }
.dsh-quota-info-state-action { margin-top: 18px; }
.dsh-quota-info-state-hint { max-width: 310px; margin: 12px 0 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.dsh-quota-info-spinner {
  box-sizing: border-box; width: 30px; height: 30px; border-radius: 50%;
  border: 2.5px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
  border-top-color: var(--dsw-alias-brand-primary);
  animation: dsh-quota-info-spin 0.85s linear infinite;
}
.dsh-quota-info-summary { min-width: 0; }
.dsh-quota-info-eyebrow { font-size: 12px; line-height: 18px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-quota-info-hero { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 16px; min-width: 0; margin-top: 2px; }
.dsh-quota-info-hero-multi { gap: 2px 18px; }
.dsh-quota-info-wallet { display: inline-flex; align-items: baseline; gap: 6px; min-width: 0; }
.dsh-quota-info-hero-amount {
  max-width: 100%; color: var(--dsw-alias-label-primary); font-size: 36px; line-height: 44px;
  font-weight: 600; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; white-space: nowrap;
  overflow-wrap: anywhere;
}
.dsh-quota-info-hero-multi .dsh-quota-info-hero-amount { font-size: 29px; line-height: 38px; }
.dsh-quota-info-currency-tag {
  flex: none; padding: 0 7px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; font-weight: 500;
}
.dsh-quota-info-no-main { margin-top: 6px; font-size: 15px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.dsh-quota-info-bonus {
  display: flex; flex-direction: column; gap: 8px; margin-top: 14px; padding: 11px 12px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-2);
}
.dsh-quota-info-bonus-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dsh-quota-info-bonus-label { display: inline-flex; align-items: center; gap: 6px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 20px; }
.dsh-quota-info-bonus-icon { flex: none; display: inline-flex; color: var(--dsw-alias-brand-primary); }
.dsh-quota-info-bonus-amount { flex: none; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 20px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dsh-quota-info-notice {
  display: flex; align-items: flex-start; gap: 8px; margin-top: 14px; padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
  color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 18px;
}
.dsh-quota-info-notice-icon { flex: none; display: inline-flex; margin-top: 2px; color: var(--dsw-alias-state-warn-primary); }
.dsh-quota-info-links { display: flex; flex-wrap: wrap; gap: 10px; padding: 0 24px 16px; }
.dsh-quota-info-action {
  box-sizing: border-box; flex: 1 1 128px; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 40px; padding: 8px 12px; border: 1px solid transparent; border-radius: 10px;
  font: inherit; font-size: 13px; line-height: 20px; font-weight: 550; text-align: center; text-decoration: none;
  white-space: nowrap; cursor: pointer; transition: background-color 120ms ease, opacity 120ms ease;
}
.dsh-quota-info-action:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dsh-quota-info-action[data-variant="primary"] { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.dsh-quota-info-action[data-variant="primary"]:hover { opacity: 0.88; }
.dsh-quota-info-action[data-variant="primary"]:active { opacity: 0.8; }
.dsh-quota-info-action[data-variant="secondary"] { border-color: var(--dsw-alias-border-l2); background: transparent; color: var(--dsw-alias-label-primary); }
.dsh-quota-info-action[data-variant="secondary"]:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }
.dsh-quota-info-action[data-variant="secondary"]:active { background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent); }
.dsh-quota-info-action-icon { flex: none; display: inline-flex; }
.dsh-quota-info-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 24px 20px; }
.dsh-quota-info-updated { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dsh-quota-info-refresh {
  flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 28px; padding: 4px 8px;
  border: 1px solid transparent; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer;
}
.dsh-quota-info-refresh:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); color: var(--dsw-alias-label-primary); }
.dsh-quota-info-refresh:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsh-quota-info-refresh:disabled { opacity: 0.62; cursor: default; }
.dsh-quota-info-refresh-icon { display: inline-flex; }
.dsh-quota-info-refresh[data-loading="true"] .dsh-quota-info-refresh-icon { animation: dsh-quota-info-spin 0.85s linear infinite; }
@keyframes dsh-quota-info-spin { to { transform: rotate(360deg); } }
@keyframes dsh-quota-info-pulse { 0%, 100% { opacity: 0.48; } 50% { opacity: 0.92; } }
@keyframes dsh-quota-info-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes dsh-quota-info-rise { from { opacity: 0; transform: translateY(6px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .dsh-quota-info-backdrop, .dsh-quota-info-panel { animation: none; }
  .dsh-quota-info-spinner, .dsh-quota-info-refresh[data-loading="true"] .dsh-quota-info-refresh-icon,
  .dsh-quota-info-trigger[data-tone="loading"] .dsh-quota-info-amount { animation: none; }
  .dsh-quota-info-trigger, .dsh-quota-info-action { transition: none; }
}
@media (max-width: 480px) {
  .dsh-quota-info-backdrop { padding: 16px 12px; }
  .dsh-quota-info-panel { max-height: calc(100vh - 32px); }
  .dsh-quota-info-header { padding: 20px 20px 0; }
  .dsh-quota-info-body { padding: 20px; }
  .dsh-quota-info-links { padding: 0 20px 14px; }
  .dsh-quota-info-meta { padding: 0 20px 18px; }
  .dsh-quota-info-hero-amount { font-size: 32px; line-height: 40px; }
  .dsh-quota-info-hero-multi .dsh-quota-info-hero-amount { font-size: 26px; line-height: 34px; }
}
`;

    function sanitizeWallets(raw) {
      if (!Array.isArray(raw)) return [];
      return raw.filter((wallet) => wallet && typeof wallet === 'object'
        && typeof wallet.currency === 'string' && typeof wallet.balance === 'string');
    }

    function formatCents(cents) {
      const whole = (cents / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const fraction = (cents % 100n).toString().padStart(2, '0');
      return whole + '.' + fraction;
    }

    /** Mirrors the account page's display rule: show 2 decimals, flag sub-cent
     *  positive amounts, and never show a negative zero. */
    function formatAmount(raw, currency) {
      const symbol = currency === 'CNY' ? '¥' : '$';
      const input = String(raw == null ? '' : raw).trim().replace(/,/g, '');
      const match = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(input);
      if (!match) return symbol + input;
      const negative = match[1] === '-';
      const intPart = match[2].replace(/^0+(?=\d)/, '');
      const fraction = match[3] || '';
      const digits = (fraction + '00').slice(0, 2);
      const subCent = /[1-9]/.test(fraction.slice(2));
      let cents = BigInt(intPart) * 100n + BigInt(digits);
      if (negative) {
        if (cents === 0n && subCent) cents = 1n;
        if (cents === 0n) return symbol + '0.00';
        return '-' + symbol + formatCents(cents);
      }
      if (cents === 0n && subCent) return '<' + symbol + '0.01';
      return symbol + formatCents(cents);
    }

    function isPositiveAmount(raw) {
      const input = String(raw == null ? '' : raw).trim().replace(/,/g, '');
      if (!/^\+?(?:\d+(?:\.\d+)?|\.\d+)$/.test(input)) return false;
      return /[1-9]/.test(input);
    }

    function safeHttpUrl(value) {
      if (typeof value !== 'string' || value.trim() === '') return null;
      try {
        const url = new URL(value);
        return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
      } catch (_error) {
        return null;
      }
    }

    function formatClock(timestamp, locale) {
      try {
        return new Intl.DateTimeFormat(locale || undefined, {
          hour: '2-digit', minute: '2-digit', hour12: false,
        }).format(new Date(timestamp));
      } catch (_error) {
        const date = new Date(timestamp);
        return String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
      }
    }

    function positiveBonusWallets(balances) {
      return balances.bonus.filter((wallet) => isPositiveAmount(wallet.balance));
    }

    function pickPrimaryWallet(balances) {
      const main = balances.value;
      return main.find((wallet) => wallet.currency === 'CNY') || main[0] || positiveBonusWallets(balances)[0] || null;
    }

    function availableLinks(view) {
      const raw = view && view.links;
      if (!raw) return { usage: null, topUp: null };
      return { usage: safeHttpUrl(raw.usageUrl), topUp: safeHttpUrl(raw.topUpUrl) };
    }

    function phaseOf(state) {
      if (!state.view) return state.accountFailed ? 'accountError' : 'loading';
      if (state.view.status !== 'credential-stored') return 'signedOut';
      if (state.balances) return state.error ? 'stale' : 'ready';
      if (state.loading) return 'loading';
      if (state.error === 'unavailable') return 'unavailable';
      if (state.error) return 'error';
      return 'loading';
    }

    function chipPresentation(state, t) {
      const phase = phaseOf(state);
      if (phase === 'ready' || phase === 'stale') {
        const wallet = pickPrimaryWallet(state.balances);
        if (!wallet) return { text: t('chip.noBalance'), tone: 'muted', title: t('chip.openTitle') };
        const amount = formatAmount(wallet.balance, wallet.currency);
        return { text: amount, tone: 'ready', title: t('chip.openWithAmount', { amount }) };
      }
      if (phase === 'signedOut') return { text: t('chip.signedOut'), tone: 'muted', title: t('chip.openTitle') };
      if (phase === 'loading') return { text: t('chip.loading'), tone: 'loading', title: t('chip.openTitle') };
      return { text: t('chip.unavailable'), tone: 'error', title: t('chip.openTitle') };
    }

    function callDisposer(value) {
      if (typeof value === 'function') return value();
      if (value && typeof value.dispose === 'function') return value.dispose();
      return undefined;
    }

    function createController(ctx) {
      let state = {
        open: false,
        view: undefined,
        accountFailed: false,
        loading: false,
        balances: null,
        error: null,
        updatedAt: null,
      };
      const listeners = new Set();
      let disposed = false;
      let sequence = 0;
      let inflight = null;
      let timer = null;
      let offChange = null;
      let offRefresh = null;

      const notify = () => {
        for (const listener of Array.from(listeners)) {
          try { listener(); } catch (_error) { /* a listener must not break the others */ }
        }
      };
      const setState = (patch) => {
        state = Object.assign({}, state, patch);
        notify();
      };
      const isSignedIn = (view) => Boolean(view && view.status === 'credential-stored');
      const invalidate = () => { sequence += 1; inflight = null; };
      const getLocale = () => {
        const snapshot = ctx.locale.getSnapshot();
        return snapshot && typeof snapshot.active === 'string' ? snapshot.active : 'en';
      };

      const refresh = () => {
        if (disposed) return Promise.resolve();
        const snapshot = ctx.accountUi.getSnapshot();
        const view = snapshot && snapshot.view;
        const accountFailed = Boolean(snapshot && snapshot.failed);
        if (!isSignedIn(view)) {
          const staleState = state.view !== view || state.accountFailed !== accountFailed
            || state.loading || state.balances || state.error || state.updatedAt;
          invalidate();
          if (staleState) {
            setState({ view, accountFailed, loading: false, balances: null, error: null, updatedAt: null });
          }
          return Promise.resolve();
        }
        if (state.view !== view || state.accountFailed !== accountFailed) {
          setState({ view, accountFailed });
        }
        if (inflight) return inflight.promise;
        const token = ++sequence;
        let metadata;
        try {
          metadata = ctx.accountUi.clientMetadata(getLocale());
        } catch (_error) {
          setState({ loading: false, error: 'request' });
          return Promise.resolve();
        }
        setState({ loading: true, error: null });
        const promise = (async () => {
          try {
            const result = await ctx.remote.account.getBalance(metadata);
            if (disposed || token !== sequence) return;
            if (result && result.ok) {
              const value = result.value;
              if (value && value.status === 'ready') {
                setState({
                  balances: {
                    value: sanitizeWallets(value.value),
                    bonus: sanitizeWallets(value.bonusWallets),
                  },
                  error: null,
                  updatedAt: Date.now(),
                  loading: false,
                  accountFailed: false,
                });
                return;
              }
              setState({ error: 'unavailable', loading: false });
              return;
            }
            setState({ error: 'request', loading: false });
          } catch (_error) {
            if (disposed || token !== sequence) return;
            setState({ error: 'request', loading: false });
          } finally {
            if (inflight && inflight.token === token) inflight = null;
          }
        })();
        inflight = { token, promise };
        return promise;
      };

      const onAccountChange = (snapshot, reset) => {
        if (disposed) return;
        const source = snapshot || ctx.accountUi.getSnapshot();
        const view = source && source.view;
        const accountFailed = Boolean(source && source.failed);
        const wasSignedIn = isSignedIn(state.view);
        if (!isSignedIn(view)) {
          invalidate();
          setState({ view, accountFailed, loading: false, balances: null, error: null, updatedAt: null });
          return;
        }
        if (reset || !wasSignedIn) {
          invalidate();
          setState({ view, accountFailed, loading: false, balances: null, error: null, updatedAt: null });
          void refresh();
          return;
        }
        setState({ view, accountFailed });
      };

      const start = () => {
        if (disposed) return () => {};
        const initial = ctx.accountUi.getSnapshot();
        state = Object.assign({}, state, {
          view: initial && initial.view,
          accountFailed: Boolean(initial && initial.failed),
        });
        offChange = ctx.on('account-ui/change', onAccountChange);
        offRefresh = ctx.on('account-ui/refresh', () => refresh());
        timer = setInterval(() => {
          if (!disposed && state.open && isSignedIn(state.view)) void refresh();
        }, REFRESH_INTERVAL_MS);
        if (isSignedIn(state.view)) void refresh();
        return stop;
      };

      const stop = () => {
        if (disposed) return;
        disposed = true;
        sequence += 1;
        inflight = null;
        if (timer !== null) clearInterval(timer);
        timer = null;
        callDisposer(offChange);
        callDisposer(offRefresh);
        offChange = null;
        offRefresh = null;
        listeners.clear();
      };

      const open = () => {
        if (disposed) return;
        if (state.open) {
          void refresh();
          return;
        }
        setState({ open: true });
        void refresh();
      };
      const close = () => {
        if (disposed) return;
        if (state.open) setState({ open: false });
      };
      const signInApi = () => {
        if (typeof ctx.get !== 'function') return undefined;
        const api = ctx.get('accountSignIn');
        return api && typeof api.open === 'function' ? api : undefined;
      };
      const beginSignIn = () => {
        if (disposed) return false;
        const api = signInApi();
        if (!api) return false;
        const wasOpen = state.open;
        if (wasOpen) close();
        try {
          api.open();
          return true;
        } catch (_error) {
          if (wasOpen && !disposed) open();
          return false;
        }
      };

      return {
        getState: () => state,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        start,
        stop,
        refresh,
        open,
        close,
        beginSignIn,
        canSignIn: () => Boolean(signInApi()),
        locale: getLocale,
      };
    }

    function useControllerState(controller) {
      const [state, setState] = React.useState(() => controller.getState());
      React.useEffect(() => {
        let active = true;
        const update = () => { if (active) setState(controller.getState()); };
        const unsubscribe = controller.subscribe(update);
        update();
        return () => { active = false; unsubscribe(); };
      }, [controller]);
      return state;
    }

    function WalletIcon({ size = 18 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M5.25 7.5V6.75A2.25 2.25 0 0 1 7.5 4.5h9.5a2 2 0 0 1 2 2v1.25' }),
        h('path', { d: 'M4 8.75A2.25 2.25 0 0 1 6.25 6.5H18a2 2 0 0 1 2 2v8.75a2.25 2.25 0 0 1-2.25 2.25h-11.5A2.25 2.25 0 0 1 4 17.25V8.75Z' }),
        h('path', { d: 'M20 11h-3.1a2 2 0 0 0 0 4H20' }),
        h('circle', { cx: 16.8, cy: 13, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      );
    }

    function AccountIcon({ size = 22 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('circle', { cx: 12, cy: 8, r: 3.2 }),
        h('path', { d: 'M5.5 19.5c.55-3.1 3.05-4.95 6.5-4.95s5.95 1.85 6.5 4.95' }),
      );
    }

    function AlertIcon({ size = 22 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('circle', { cx: 12, cy: 12, r: 8.5 }),
        h('path', { d: 'M12 7.5v5.5' }),
        h('circle', { cx: 12, cy: 16.3, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      );
    }

    function CloseIcon() {
      return h('svg', {
        width: 18, height: 18, viewBox: '0 0 18 18', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'm4.5 4.5 9 9M13.5 4.5l-9 9' }),
      );
    }

    function ChevronIcon() {
      return h('svg', {
        width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'm4.25 2.5 3.5 3.5-3.5 3.5' }),
      );
    }

    function RefreshIcon() {
      return h('svg', {
        width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M20 12a8 8 0 1 1-2.6-5.9' }),
        h('path', { d: 'M20 4.5V10h-5.5' }),
      );
    }

    function ExternalIcon() {
      return h('svg', {
        width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M9.5 3.5h4v4M13.5 3.5 7 10' }),
        h('path', { d: 'M7.5 4H4.75A1.75 1.75 0 0 0 3 5.75v5.5A1.75 1.75 0 0 0 4.75 13h5.5A1.75 1.75 0 0 0 12 11.25V8.5' }),
      );
    }

    function GiftIcon() {
      return h('svg', {
        width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false',
      },
        h('rect', { x: 3.5, y: 9.5, width: 17, height: 10.5, rx: 2 }),
        h('path', { d: 'M12 9.5V20M3.5 14.25h17' }),
        h('path', { d: 'M12 9.5c-1.2-3.7-5.5-4.2-5.5-1.7 0 1.7 2.5 1.7 5.5 1.7Z' }),
        h('path', { d: 'M12 9.5c1.2-3.7 5.5-4.2 5.5-1.7 0 1.7-2.5 1.7-5.5 1.7Z' }),
      );
    }

    function FooterEntry({ wide, t, controller }) {
      const state = useControllerState(controller);
      const presentation = chipPresentation(state, t);
      const rail = !wide;
      return h('div', { className: 'dsh-quota-info-root', 'data-rail': rail ? 'true' : 'false' },
        h('style', null, CSS),
        h('button', {
          type: 'button',
          className: 'dsh-quota-info-trigger',
          'data-rail': rail ? 'true' : 'false',
          'data-tone': presentation.tone,
          onClick: () => controller.open(),
          title: presentation.title,
          'aria-label': presentation.title,
          'aria-haspopup': 'dialog',
          'aria-expanded': state.open ? 'true' : 'false',
          'aria-controls': state.open ? 'dsh-quota-info-dialog' : undefined,
        },
          h('span', { className: 'dsh-quota-info-leading', 'aria-hidden': true }, h(WalletIcon, { size: 18 })),
          h('span', { className: 'dsh-quota-info-label' }, t('chip.label')),
          h('span', { className: 'dsh-quota-info-amount' }, presentation.text),
          h('span', { className: 'dsh-quota-info-chevron', 'aria-hidden': true }, h(ChevronIcon)),
        ),
      );
    }

    function OverlayEntry({ t, controller }) {
      const state = useControllerState(controller);
      const phase = phaseOf(state);
      const locale = controller.locale();
      const open = state.open;
      const panelRef = React.useRef(null);
      const [signInUnavailable, setSignInUnavailable] = React.useState(false);

      React.useEffect(() => {
        if (!open) {
          setSignInUnavailable(false);
          return undefined;
        }
        if (typeof document === 'undefined') return undefined;
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const focusFrame = window.requestAnimationFrame(() => {
          if (panelRef.current) panelRef.current.focus({ preventScroll: true });
        });
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            controller.close();
            return;
          }
          if (event.key !== 'Tab' || !panelRef.current) return;
          const panel = panelRef.current;
          const candidates = Array.from(panel.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          )).filter((element) => element.getClientRects().length > 0
            && element.getAttribute('aria-hidden') !== 'true');
          if (candidates.length === 0) {
            event.preventDefault();
            panel.focus({ preventScroll: true });
            return;
          }
          const first = candidates[0];
          const last = candidates[candidates.length - 1];
          const active = document.activeElement;
          if (active === panel || !panel.contains(active)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus({ preventScroll: true });
          } else if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus({ preventScroll: true });
          } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus({ preventScroll: true });
          }
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          window.cancelAnimationFrame(focusFrame);
          document.removeEventListener('keydown', onKeyDown, true);
          document.body.style.overflow = previousOverflow;
          if (previousFocus && previousFocus.isConnected && typeof previousFocus.focus === 'function') {
            previousFocus.focus({ preventScroll: true });
          }
        };
      }, [open, controller]);

      if (!open) return null;

      const links = availableLinks(state.view);
      const bonusWallets = state.balances ? positiveBonusWallets(state.balances) : [];
      const mainWallets = state.balances ? state.balances.value : [];
      const isLoadingBalance = phase === 'loading' && Boolean(state.view && state.view.status === 'credential-stored');
      const showLinks = Boolean((links.usage || links.topUp)
        && phase !== 'loading' && phase !== 'signedOut' && phase !== 'accountError');
      const showMeta = Boolean(state.updatedAt) && (phase === 'ready' || phase === 'stale');
      const signInAvailable = controller.canSignIn();
      const linkHasData = phase === 'ready' || phase === 'stale';

      const stateBlock = (icon, kind, title, text, action) => h('div', {
        className: 'dsh-quota-info-state', role: 'status', 'aria-live': 'polite',
      },
        h('span', { className: 'dsh-quota-info-state-icon', 'data-kind': kind, 'aria-hidden': true }, icon),
        h('h3', { className: 'dsh-quota-info-state-title' }, title),
        h('p', { className: 'dsh-quota-info-state-text' }, text),
        action || null,
      );

      const retryButton = h('button', {
        type: 'button',
        className: 'dsh-quota-info-action dsh-quota-info-state-action',
        'data-variant': 'primary',
        onClick: () => { void controller.refresh(); },
        disabled: state.loading,
      }, t('dialog.retry'));

      let body;
      if (phase === 'loading') {
        body = h('div', { className: 'dsh-quota-info-state', role: 'status', 'aria-live': 'polite' },
          h('span', { className: 'dsh-quota-info-spinner', 'aria-hidden': true }),
          h('h3', { className: 'dsh-quota-info-state-title' }, t('dialog.loadingTitle')),
          h('p', { className: 'dsh-quota-info-state-text' }, t('dialog.loadingBody')),
        );
      } else if (phase === 'signedOut') {
        let action = null;
        if (signInAvailable) {
          action = h('button', {
            type: 'button',
            className: 'dsh-quota-info-action dsh-quota-info-state-action',
            'data-variant': 'primary',
            disabled: signInUnavailable,
            onClick: () => {
              if (!controller.beginSignIn()) setSignInUnavailable(true);
            },
          }, t('dialog.signIn'));
        }
        const hint = !signInAvailable || signInUnavailable
          ? h('p', { className: 'dsh-quota-info-state-hint' }, t('dialog.signInHint'))
          : null;
        body = stateBlock(h(AccountIcon), 'neutral', t('dialog.signedOutTitle'), t('dialog.signedOutBody'),
          action || hint ? h(React.Fragment, null, action, hint) : null);
      } else if (phase === 'accountError') {
        body = stateBlock(h(AlertIcon), 'warn', t('dialog.accountErrorTitle'), t('dialog.accountErrorBody'), retryButton);
      } else if (phase === 'error' || phase === 'unavailable') {
        const title = phase === 'unavailable' ? t('dialog.unavailableTitle') : t('dialog.errorTitle');
        const text = phase === 'unavailable' ? t('dialog.unavailableBody') : t('dialog.errorBody');
        body = stateBlock(h(AlertIcon), 'neutral', title, text, retryButton);
      } else if (mainWallets.length === 0 && bonusWallets.length === 0) {
        body = stateBlock(h(WalletIcon, { size: 22 }), 'neutral', t('dialog.emptyTitle'), t('dialog.emptyBody'), null);
      } else {
        const mainBlock = mainWallets.length > 0
          ? h(React.Fragment, null,
            h('div', { className: 'dsh-quota-info-eyebrow' }, t('dialog.primary')),
            h('div', { className: 'dsh-quota-info-hero' + (mainWallets.length > 1 ? ' dsh-quota-info-hero-multi' : '') },
              mainWallets.map((wallet, index) => h('span', {
                className: 'dsh-quota-info-wallet', key: wallet.currency + '-' + index,
              },
                h('span', { className: 'dsh-quota-info-hero-amount' }, formatAmount(wallet.balance, wallet.currency)),
                mainWallets.length > 1
                  ? h('span', { className: 'dsh-quota-info-currency-tag' }, wallet.currency)
                  : null,
              )),
            ),
          )
          : h(React.Fragment, null,
            h('div', { className: 'dsh-quota-info-eyebrow' }, t('dialog.primary')),
            h('div', { className: 'dsh-quota-info-no-main' }, t('dialog.noMain')),
          );
        const bonusBlock = bonusWallets.length > 0
          ? h('div', { className: 'dsh-quota-info-bonus' },
            bonusWallets.map((wallet, index) => h('div', {
              className: 'dsh-quota-info-bonus-row', key: wallet.currency + '-' + index,
            },
              h('span', { className: 'dsh-quota-info-bonus-label' },
                h('span', { className: 'dsh-quota-info-bonus-icon', 'aria-hidden': true }, h(GiftIcon)),
                h('span', null, t('dialog.bonus')),
              ),
              h('span', { className: 'dsh-quota-info-bonus-amount' }, formatAmount(wallet.balance, wallet.currency)),
            )),
          )
          : null;
        const staleBlock = phase === 'stale'
          ? h('div', { className: 'dsh-quota-info-notice', role: 'status', 'aria-live': 'polite' },
            h('span', { className: 'dsh-quota-info-notice-icon', 'aria-hidden': true }, h(AlertIcon, { size: 15 })),
            h('span', null, t('dialog.stale', { time: formatClock(state.updatedAt, locale) })),
          )
          : null;
        body = h('div', { className: 'dsh-quota-info-summary' }, mainBlock, bonusBlock, staleBlock);
      }

      const linkButton = (kind, href, label, primary) => {
        const variant = primary ? 'primary' : 'secondary';
        return h('a', {
          className: 'dsh-quota-info-action', 'data-variant': variant,
          href, target: '_blank', rel: 'noopener noreferrer',
        },
          h('span', null, label),
          h('span', { className: 'dsh-quota-info-action-icon', 'aria-hidden': true }, h(ExternalIcon)),
        );
      };
      const linkNodes = [];
      if (showLinks && links.usage) {
        linkNodes.push(h(React.Fragment, { key: 'usage' },
          linkButton('usage', links.usage, t('dialog.usage'), linkHasData)));
      }
      if (showLinks && links.topUp) {
        linkNodes.push(h(React.Fragment, { key: 'top-up' },
          linkButton('top-up', links.topUp, t('dialog.topUp'), linkHasData && !links.usage)));
      }

      const meta = showMeta
        ? h('div', { className: 'dsh-quota-info-meta' },
          h('span', { className: 'dsh-quota-info-updated' },
            t('dialog.updated', { time: formatClock(state.updatedAt, locale) })),
          h('button', {
            type: 'button',
            className: 'dsh-quota-info-refresh',
            'data-loading': state.loading ? 'true' : 'false',
            disabled: state.loading,
            onClick: () => { void controller.refresh(); },
          },
            h('span', { className: 'dsh-quota-info-refresh-icon', 'aria-hidden': true }, h(RefreshIcon)),
            h('span', null, state.loading ? t('dialog.refreshing') : t('dialog.refresh')),
          ),
        )
        : null;

      return h('div', {
        className: 'dsh-quota-info-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) controller.close();
        },
      },
        h(React.Fragment, null,
          h('style', null, CSS),
          h('section', {
            ref: panelRef,
            id: 'dsh-quota-info-dialog',
            className: 'dsh-quota-info-panel',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'dsh-quota-info-title',
            'aria-busy': isLoadingBalance || phase === 'loading' ? 'true' : 'false',
            tabIndex: -1,
          },
            h('header', { className: 'dsh-quota-info-header' },
              h('div', { className: 'dsh-quota-info-heading' },
                h('span', { className: 'dsh-quota-info-mark', 'aria-hidden': true }, h(WalletIcon, { size: 21 })),
                h('div', { className: 'dsh-quota-info-heading-copy' },
                  h('h2', { id: 'dsh-quota-info-title', className: 'dsh-quota-info-title' }, t('dialog.title')),
                  h('p', { className: 'dsh-quota-info-subtitle' }, t('dialog.subtitle')),
                ),
              ),
              h('button', {
                type: 'button',
                className: 'dsh-quota-info-close',
                title: t('dialog.close'),
                'aria-label': t('dialog.close'),
                onClick: () => controller.close(),
              }, h(CloseIcon)),
            ),
            h('div', { className: 'dsh-quota-info-body' }, body),
            linkNodes.length > 0 ? h('div', { className: 'dsh-quota-info-links' }, linkNodes) : null,
            meta,
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account', 'remoteAccess', 'accountUi'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'quota-info: dictionaries');
        ctx.effect(() => ctx.remoteAccess.whenAccess('account/watch', () => {
          const controller = createController(ctx);
          const stopController = controller.start();
          const disposeFooter = ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
            name: 'sidebar.footer.action', id: 'dsh-quota-info', order: 20, locale: NS,
          }, (props) => h(FooterEntry, Object.assign({}, props, { controller }))));
          const disposeOverlay = ctx.slots.inject('shell.overlay', () => ctx.slots.register({
            name: 'shell.overlay', id: 'dsh-quota-info', order: 20, locale: NS,
          }, (props) => h(OverlayEntry, Object.assign({}, props, { controller }))));
          return () => {
            callDisposer(disposeOverlay);
            callDisposer(disposeFooter);
            stopController();
          };
        }), 'quota-info: account access');
      },
    };
  },
});
