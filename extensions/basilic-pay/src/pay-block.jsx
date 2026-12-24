import { useEffect, useState } from 'preact/hooks';
import { BACKEND_URL } from './config.js';

const t = (key, vars) => shopify.i18n.translate(key, vars);
const POLL_MS = 4000;
const RETRY_MS = 2000;
const MAX_RETRIES = 10;
const FINAL = ['paid', 'expired', 'cancelled'];
// The server answers this code for an order that Basilic does not collect. The block then shows nothing.
const HIDE = ['order_not_payable', 'feature_disabled', 'unauthorized', 'order_not_found', 'order_not_bound'];

// Same table as ZERO_DECIMAL_FIAT_CURRENCIES in packages/common/src/utils/currency-decimals.ts.
const ZERO_DECIMAL = ['MXN'];
/** The amount with the decimals that the platform uses, for example `10.00` or `1234` for MXN. */
const money = (amount, currency) => Number(amount).toFixed(ZERO_DECIMAL.includes(currency) ? 0 : 2);

async function call(path, init) {
  const res = await fetch(`${BACKEND_URL}${path}`, init);
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json };
}

/** The example that the merchant sees in the checkout editor. The editor has no real order to pay. */
export function EditorPreview() {
  return (
    <s-box padding="base" border="base" borderRadius="base">
      <s-stack direction="block" gap="base">
        <s-heading>{t('title')}</s-heading>
        <s-text>{t('editorHint')}</s-text>
        <s-button variant="primary" disabled>{t('payNow')}</s-button>
      </s-stack>
    </s-box>
  );
}

/**
 * `order` is { checkoutToken } or { orderId }, or null while unknown.
 * `returnUrl` is the page where the buyer comes back after the payment.
 * `hideFirstLoad` shows nothing until the first answer, for a page that also opens for orders of other payment methods.
 */
export function PayBlock({ order, returnUrl, hideFirstLoad = false }) {
  const [link, setLink] = useState(null);
  const [linkStatus, setLinkStatus] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify(order);

  useEffect(() => {
    if (!order || !returnUrl) return;
    let timer;
    let stop = false;
    let tries = 0;
    const pay = async () => {
      try {
        const token = await shopify.sessionToken.get();
        const { status, json } = await call('/api/shopify/pay', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...order, returnUrl }),
        });
        if (stop) return;
        if (status === 200) return setLink(json);
        if (status === 409 && json.error === 'retry' && ++tries < MAX_RETRIES) return void (timer = setTimeout(pay, RETRY_MS));
        // After the last `retry` answer, show the retry button, not "not available".
        if (HIDE.includes(json.error)) return setError('hide');
        setError(json.error !== 'retry' && (status === 409 || status === 422) ? 'notAvailable' : 'retry');
      } catch {
        if (!stop) setError('retry');
      }
    };
    setError(null);
    pay();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [key, returnUrl, attempt]);

  useEffect(() => {
    if (!link) return;
    let timer;
    let stop = false;
    const tick = async () => {
      try {
        const { status, json } = await call(`/api/t/${encodeURIComponent(link.slug)}/status`);
        if (stop) return;
        if (status === 200) {
          setLinkStatus(json);
          if (FINAL.includes(json.status)) return;
        }
      } catch {
        // A failed poll keeps the last state. The next tick tries again.
      }
      if (!stop) timer = setTimeout(tick, POLL_MS);
    };
    tick();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [link?.slug]);

  // Without a return URL the route refuses the call, so the block hides.
  if (!order || !returnUrl || error === 'hide') return null;
  // After a click on "try again" the spinner shows, so the block does not disappear under the buyer.
  if (hideFirstLoad && !link && !error && attempt === 0) return null;
  const status = linkStatus?.status ?? (link ? 'active' : null);
  const progress = linkStatus?.paymentInProgress;
  const due = linkStatus?.remainingAmount ?? link?.amount;
  // The buyer has paid and the provider holds the payment. The buyer must not pay again.
  const received = status === 'active' && linkStatus?.payerPaid === true;

  return (
    <s-box padding="base" border="base" borderRadius="base">
      <s-stack direction="block" gap="base">
        <s-heading>{t('title')}</s-heading>
        {!link && !error && <s-spinner accessibilityLabel={t('loading')} />}
        {error === 'notAvailable' && <s-text>{t('notAvailable')}</s-text>}
        {error === 'retry' && (
          <>
            <s-text tone="critical">{t('retry')}</s-text>
            <s-button onClick={() => setAttempt((n) => n + 1)}>{t('tryAgain')}</s-button>
          </>
        )}
        {received && <s-text type="strong">{t('received')}</s-text>}
        {status === 'active' && !received && progress && (
          <s-text>{t('inProgress', { method: t(`method.${progress.method}`) })}</s-text>
        )}
        {status === 'active' && !received && (
          <>
            <s-text type="strong">{t('waiting', { amount: money(due, link.currency), currency: link.currency })}</s-text>
            <s-text>{t('hint')}</s-text>
            <s-button variant="primary" href={link.url} target="_blank">{t('payNow')}</s-button>
          </>
        )}
        {status === 'paid' && <s-text type="strong">{t('paid')}</s-text>}
        {(status === 'expired' || status === 'cancelled') && <s-text>{t('expired')}</s-text>}
      </s-stack>
    </s-box>
  );
}
