export interface AdminAnnouncementListParams {
  page?: number;
  limit?: number;
  status?: number;
  type?: number;
}

export interface AdminAnnouncementSaveDto {
  id?: number;
  status: number;
  priority: number;
  type: number;
  publish_time?: string | null;
  translations: Array<{
    language: string;
    title: string;
    content: string;
  }>;
}
