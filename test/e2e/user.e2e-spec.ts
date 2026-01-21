import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from 'src/app.module';
import { TransformInterceptor } from '../../src/common/interceptors/transform.interceptor';

import { HttpExceptionFilter } from '../../src/common/filters/http-exception.filter';

describe('UserModule (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    app.useGlobalInterceptors(new TransformInterceptor());
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  }, 10000); // verify if longer timeout is needed

  afterAll(async () => {
    await app.close();
  });

  it('/users (POST) - should create a user', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'E2E User',
        email: 'e2e@example.com',
        password: 'Password123!',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.data.id).toBeDefined();
        expect(res.body.data.name).toBe('E2E User');
        expect(res.body.data.email).toBe('e2e@example.com');
      });
  });

  it('/users (POST) - should return 400 on invalid email', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'Invalid User',
        email: 'not-an-email',
      })
      .expect(400);
  });
});
