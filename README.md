# API Todo List - NestJS

## Identitas
Nama: **Fahmi Aqila Maulana**  
Kelas: **XI RPL 1**

---

## Deskripsi
Proyek ini adalah **API Todo List sederhana** menggunakan **NestJS** tanpa database.  
Data hanya disimpan di dalam **array in-memory**, sehingga akan hilang ketika server dimatikan.

Tujuan utama project ini:
- Belajar dasar **REST API** dengan NestJS  
- Memahami struktur project NestJS  
- Menerapkan **Controller** dan **Service**  
- Menggunakan **DTO** dengan `class-validator` & `class-transformer`

---

## Teknologi
- [NestJS](https://nestjs.com/) `^11.0.1`  
- [TypeScript](https://www.typescriptlang.org/) `^5.7.3`  
- [Class Validator](https://github.com/typestack/class-validator) `^0.14.2`  
- [Class Transformer](https://github.com/typestack/class-transformer) `^0.5.1`  
- [Jest](https://jestjs.io/) untuk testing  

---

## 🔧 Instalasi & Menjalankan
1. **Clone repository**
   ```bash
   git clone https://github.com/[username]/project-todolist.nest.git
   cd project-todolist.nest

## Endpoint
| Method | Endpoint    | Deskripsi                       |
| ------ | ----------- | ------------------------------- |
| GET    | /todos      | Menampilkan semua todo          |
| GET    | /todos/\:id | Menampilkan todo berdasarkan ID |
| POST   | /todos      | Menambah todo baru              |
| PUT    | /todos/\:id | Update todo berdasarkan ID      |
| DELETE | /todos/\:id | Hapus todo berdasarkan ID       |

## Struktur project
src/
 ├── app.module.ts       # Root module
 ├── main.ts             # Entry point
 └── todos/              # Module Todo
      ├── todos.controller.ts
      ├── todos.service.ts
      ├── dto/
      └── entities/

