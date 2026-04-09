export class FindProductDto {
  order?: 'asc'|'desc';
  cursor?: string;
  perPage?: number;
}
