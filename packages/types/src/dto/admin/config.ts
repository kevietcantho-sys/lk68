export interface AdminKeyValueListParams {
  page?: number;
  limit?: number;
  keyword?: string;
}

export interface AdminKeyValueSaveDto {
  id: number;
  value: string;
  remark: string;
}

export interface AdminCustomerServiceCreateDto {
  type: string;
  name: string;
  link: string;
  remark?: string | null;
}

export interface AdminCustomerServiceUpdateDto extends AdminCustomerServiceCreateDto {
  id: number;
}
