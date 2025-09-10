import { AddressDTO } from '../dtos/http/user';

export interface Author {
  id: number;
  name: string;
  email: string;
  address: AddressDTO;
  website: string;
}
