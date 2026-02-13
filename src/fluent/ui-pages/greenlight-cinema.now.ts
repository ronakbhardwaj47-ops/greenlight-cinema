import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import cinemaPage from '../../client/index.html';

export const greenlight_cinema = UiPage({
  $id: Now.ID['greenlight-cinema'],
  endpoint: 'x_clte2_cinema_app_greenlight.do',
  html: cinemaPage,
  direct: true
});