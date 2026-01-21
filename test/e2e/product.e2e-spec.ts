import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import { TransformInterceptor } from '../../src/common/interceptors/transform.interceptor';
import { HttpExceptionFilter } from '../../src/common/filters/http-exception.filter';

describe('ProductModule (e2e)', () => {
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
  });

  afterAll(async () => {
    await app.close();
  });

  it('/products (POST) - should create a product', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Phone',
        amount: 999,
        currency: 'USD',
        ownerId: '00000000-0000-0000-0000-000000000000',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.data.id).toBeDefined();
        expect(res.body.data.name).toBe('Phone');
        expect(res.body.data.price.amount).toBe(999);
        expect(res.body.data.price.currency).toBe('USD');
        expect(res.body.data.createdAt).toBeDefined();
      });
  });

  it('/products (POST) - should return 400 on empty name', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: '',
        amount: 999,
        currency: 'USD',
        ownerId: '00000000-0000-0000-0000-000000000000',
      })
      .expect(400);
  });
});
