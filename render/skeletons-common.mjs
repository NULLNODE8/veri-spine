// 生成檔（gen-aggregators.mjs 由 items/manifest.json 生成，勿手改）
import { entry as e_web_site_header } from './items/web-site-header.mjs';
import { entry as e_web_site_footer } from './items/web-site-footer.mjs';
import { entry as e_web_pagination } from './items/web-pagination.mjs';
import { entry as e_web_data_table } from './items/web-data-table.mjs';
import { entry as e_web_drawer_sheet } from './items/web-drawer-sheet.mjs';
import { entry as e_web_form_field_set } from './items/web-form-field-set.mjs';
import { entry as e_web_state_block } from './items/web-state-block.mjs';
import { entry as e_web_sticky_action_bar } from './items/web-sticky-action-bar.mjs';
export const COMMON_SKELETONS = {
  'site-header': e_web_site_header,
  'site-footer': e_web_site_footer,
  'pagination': e_web_pagination,
  'data-table': e_web_data_table,
  'drawer-sheet': e_web_drawer_sheet,
  'form-field-set': e_web_form_field_set,
  'state-block': e_web_state_block,
  'sticky-action-bar': e_web_sticky_action_bar,
};
