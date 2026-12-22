import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { EditorPreview, PayBlock } from './pay-block.jsx';

export default function extension() {
  render(shopify.extension?.editor ? <EditorPreview /> : <OrderStatus />, document.body);
}

// This API gives no gateway name. The server checks it, and the block hides on order_not_payable.
function OrderStatus() {
  const orderId = shopify.order?.value?.id;
  return <PayBlock order={orderId ? { orderId } : null} returnUrl={shopify.shop?.storefrontUrl} />;
}
