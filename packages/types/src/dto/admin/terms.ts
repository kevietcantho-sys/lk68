export interface AdminTermsListParams {
  page?: number;
  limit?: number;
  status?: number;
  keyword?: string;
}

export interface AdminTermsSaveDto {
  id?: number;
  status: number;
  priority: number;
  version?: string;
  translations: Array<{
    language: string;
    title: string;
    content: string;
  }>;
}
