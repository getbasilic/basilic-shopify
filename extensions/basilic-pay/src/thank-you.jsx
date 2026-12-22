import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { EditorPreview, PayBlock } from './pay-block.jsx';

export default function extension() {
  render(shopify.extension?.editor ? <EditorPreview /> : <ThankYou />, document.body);
}

function ThankYou() {
  // The checkout API gives the payment type, not the gateway name. The server checks the name.
  const options = shopify.selectedPaymentOptions?.value || [];
  if (!options.some((o) => String(o.type).toLowerCase() === 'manualpayment')) return null;
  const checkoutToken = shopify.checkoutToken?.value;
  const orderId = shopify.orderConfirmation?.value?.order?.id;
  const order = checkoutToken ? { checkoutToken } : orderId ? { orderId } : null;
  // After the payment the buyer comes back to this Thank you page. The checkout
  // API gives no URL of the page, so the block builds it from the checkout token.
  const store = shopify.shop?.storefrontUrl?.replace(/\/+$/, '');
  const returnUrl =
    store && checkoutToken ? `${store}/checkouts/cn/${encodeURIComponent(checkoutToken)}/thank-you` : store;
  return <PayBlock order={order} returnUrl={returnUrl} />;
}
