export interface AdminBannerListParams {
  page?: number;
  limit?: number;
  status?: number;
  type?: 'external' | 'app';
  keyword?: string;
}

export interface AdminBannerCreateDto {
  title: string;
  image: string;
  type?: 'external' | 'app' | null;
  link?: string | null;
  status: number;
}

export interface AdminBannerUpdateDto extends AdminBannerCreateDto {
  id: number;
}
