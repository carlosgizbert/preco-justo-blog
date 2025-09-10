import { faker } from '@faker-js/faker';
import { GetPostsResponseDTO } from '@/features/blog/models/dtos/http/posts';
import { createGetUserResponseMock } from './user.mock';

/**
 * Cria um mock de GetPostsResponse usando dados aleatórios para testes.
 *
 * @param override Campos opcionais para sobrescrever valores padrão
 * @returns Um objeto GetPostsResponse mockado
 */
export function createGetPostsResponseMock(
  override: Partial<GetPostsResponseDTO> = {}
): GetPostsResponseDTO {
  return {
    userId: faker.number.int({ min: 1, max: 100 }),
    id: faker.number.int({ min: 1, max: 1000 }),
    title: faker.lorem.sentence(),
    body: faker.lorem.paragraph(),
    author: createGetUserResponseMock(),
    ...override,
  };
}
