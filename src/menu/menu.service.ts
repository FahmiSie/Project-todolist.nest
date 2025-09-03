import { Injectable } from '@nestjs/common';

@Injectable()
export class MenuService {
  getMenu() {
    return {
      message: 'Menu API',
      endpoints: [
        'GET /todos',
        'GET /todos/:id',
        'POST /todos',
        'PUT /todos/:id',
        'DELETE /todos/:id',
      ],
    };
  }
}
