import {
  createHttpClient,
  setTokenGetter,
  setOnUnauthorized,
  createAdminAuthApi,
  createAdminAdminApi,
  createAdminUsersApi,
  createAdminWalletApi,
  createAdminGameApi,
  createAdminDashboardApi,
  createAdminReportApi,
  createAdminAnnouncementApi,
  createAdminBannerApi,
  createAdminTermsApi,
  createAdminCustomerServiceApi,
  createAdminRoleApi,
  createAdminConfigApi,
  createAdminLogApi,
} from '@lk68/api-client';

const http = createHttpClient();

export const authApi = createAdminAuthApi(http);
export const adminApi = createAdminAdminApi(http);
export const usersApi = createAdminUsersApi(http);
export const walletApi = createAdminWalletApi(http);
export const gameApi = createAdminGameApi(http);
export const dashboardApi = createAdminDashboardApi(http);
export const reportApi = createAdminReportApi(http);
export const announcementApi = createAdminAnnouncementApi(http);
export const bannerApi = createAdminBannerApi(http);
export const termsApi = createAdminTermsApi(http);
export const customerServiceApi = createAdminCustomerServiceApi(http);
export const roleApi = createAdminRoleApi(http);
export const configApi = createAdminConfigApi(http);
export const logApi = createAdminLogApi(http);

export { setTokenGetter, setOnUnauthorized };
