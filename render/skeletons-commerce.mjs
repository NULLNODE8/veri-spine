// 生成檔（gen-aggregators.mjs 由 items/manifest.json 生成，勿手改）
import { entry as e_web_cart_drawer } from './items/web-cart-drawer.mjs';
import { entry as e_web_product_detail } from './items/web-product-detail.mjs';
import { entry as e_web_variant_picker } from './items/web-variant-picker.mjs';
import { entry as e_web_sort_bar } from './items/web-sort-bar.mjs';
import { entry as e_web_price_range_filter } from './items/web-price-range-filter.mjs';
import { entry as e_web_stock_badge } from './items/web-stock-badge.mjs';
import { entry as e_web_order_confirmation } from './items/web-order-confirmation.mjs';
import { entry as e_web_return_policy_block } from './items/web-return-policy-block.mjs';
export const COMMERCE_SKELETONS = {
  'cart-drawer': e_web_cart_drawer,
  'product-detail': e_web_product_detail,
  'variant-picker': e_web_variant_picker,
  'sort-bar': e_web_sort_bar,
  'price-range-filter': e_web_price_range_filter,
  'stock-badge': e_web_stock_badge,
  'order-confirmation': e_web_order_confirmation,
  'return-policy-block': e_web_return_policy_block,
};
