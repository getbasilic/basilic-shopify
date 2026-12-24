import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { EditorPreview, PayBlock } from './pay-block.jsx';

export default function extension() {
  render(shopify.extension?.editor ? <EditorPreview /> : <OrderStatus />, document.body);
}

// This API gives no payment data, and the page opens for every order, also one paid by card.
// So the block asks the server first, and shows nothing until the server answers.
function OrderStatus() {
  const orderId = shopify.order?.value?.id;
  return <PayBlock order={orderId ? { orderId } : null} returnUrl={shopify.shop?.storefrontUrl} hideFirstLoad />;
}
