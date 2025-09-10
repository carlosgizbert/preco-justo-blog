import { faker } from '@faker-js/faker';
import { GetUserResponseDTO } from '@/features/blog/models/dtos/http/user';

/**
 * Cria um mock de GetUserResponseDTO usando dados aleatórios para testes.
 *
 * @param override Campos opcionais para sobrescrever valores padrão
 * @returns Um objeto GetUserResponseDTO mockado
 */
export function createGetUserResponseMock(
  override: Partial<GetUserResponseDTO> = {}
): GetUserResponseDTO {
  return {
    id: faker.number.int({ min: 1, max: 1000 }),
    name: faker.person.fullName(),
    username: faker.internet.displayName(),
    email: faker.internet.email(),
    address: {
      street: faker.location.street(),
      suite: faker.location.secondaryAddress(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode(),
      geo: {
        lat: faker.location.latitude().toString(),
        lng: faker.location.longitude().toString(),
      },
    },
    phone: faker.phone.number(),
    website: faker.internet.url(),
    company: {
      name: faker.company.name(),
      catchPhrase: faker.company.catchPhrase(),
      bs: faker.company.buzzPhrase(),
    },
    ...override,
  };
}
