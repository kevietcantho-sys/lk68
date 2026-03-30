import type { AxiosInstance } from 'axios';

export const createContentApi = (http: AxiosInstance) => ({
  getAnnouncements: (params?: { page?: number; limit?: number }) =>
    http.get('/api/announcement/list', { params }),

  getAnnouncementDetail: (id: number) =>
    http.get('/api/announcement/detail', { params: { id } }),

  getBanners: (params?: { limit?: number }) =>
    http.get('/api/banner/list', { params }),

  getTerms: (params?: { page?: number; limit?: number }) =>
    http.get('/api/terms/list', { params }),

  getTermsDetail: (id: number) =>
    http.get('/api/terms/detail', { params: { id } }),

  getCustomerService: (params?: { type?: string }) =>
    http.get('/api/customer-service/list', { params }),
});
