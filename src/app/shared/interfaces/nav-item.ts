import { Params } from '@angular/router';

export interface NavItem {
  label: string;
  path: string;
  queryParams?: Params;
}
