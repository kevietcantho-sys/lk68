import type { AxiosInstance } from 'axios';

export const createUploadApi = (http: AxiosInstance) => ({
  getPresignedUrl: (filename: string, filetype?: string) =>
    http.get('/api/upload/s3-presigned-url', {
      params: { filename, filetype },
    }),
});
