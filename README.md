# Microservicios con RabbitMQ y Arquitectura Hexagonal

Este proyecto contiene dos microservicios (`users-service` y `cart-service`) que se comunican a través de eventos usando RabbitMQ, implementados con arquitectura hexagonal.

## Estructura del Proyecto

```
nest-send-events-broker-with-rabitmq/
├── docker-compose.yml          # Servicios de base de datos y RabbitMQ
├── users-service/              # Microservicio de usuarios
│   ├── src/
│   │   ├── domain/             # Entidades, factories y eventos de dominio
│   │   ├── application/        # Casos de uso y puertos
│   │   └── infrastructure/     # Adaptadores (controladores, repositorios, publishers)
│   └── package.json
├── cart-service/               # Microservicio de carrito
│   ├── src/
│   │   ├── domain/             # Entidades y factories de dominio
│   │   ├── application/        # Casos de uso y puertos
│   │   └── infrastructure/     # Adaptadores (controladores, repositorios, subscribers)
│   └── package.json
└── README.md
```

## Arquitectura Hexagonal

Cada microservicio implementa una arquitectura hexagonal con:

- **Dominio**: Entidades, factories y eventos de dominio
- **Aplicación**: Casos de uso y puertos (interfaces)
- **Infraestructura**: Adaptadores que implementan los puertos

### Users Service

**Entidad**: User con `id`, `name`, `email`, `age`, `ci`

**Casos de Uso**:
- `CreateUserUseCase`: Crear un usuario y publicar evento
- `ListUsersUseCase`: Listar todos los usuarios

**Adaptadores**:
- **In**: `UserController` (REST API)
- **Out**: `TypeOrmUserRepository` (persistencia), `RabbitMQEventPublisher` (eventos)

### Cart Service

**Entidad**: User con `id`, `name`, `email`

**Casos de Uso**:
- `CreateUserUseCase`: Crear un usuario localmente
- `ListUsersUseCase`: Listar todos los usuarios

**Adaptadores**:
- **In**: `UserController` (REST API), `RabbitMQUserSubscriber` (eventos)
- **Out**: `TypeOrmUserRepository` (persistencia)

## Configuración y Ejecución

### 1. Iniciar servicios de infraestructura

```bash
# Desde la raíz del proyecto
docker-compose up -d
```

Esto inicia:
- PostgreSQL para users-service (puerto 5432)
- PostgreSQL para cart-service (puerto 5433)
- RabbitMQ (puerto 5672, management UI en 15672)

### 2. Instalar dependencias

```bash
# Users Service
cd users-service
npm install

# Cart Service
cd ../cart-service
npm install
```

### 3. Ejecutar los microservicios

```bash
# Terminal 1 - Users Service
cd users-service
npm run dev

# Terminal 2 - Cart Service
cd cart-service
npm run dev
```

- Users Service: http://localhost:3001
- Cart Service: http://localhost:3002
- RabbitMQ Management: http://localhost:15672 (admin/admin)
- **Swagger Users Service**: http://localhost:3001/api/docs
- **Swagger Cart Service**: http://localhost:3002/api/docs

## Flujo de Eventos

1. **Crear Usuario**: POST a `/users` en users-service
2. **Evento Publicado**: users-service publica evento `user:created` a RabbitMQ
3. **Evento Consumido**: cart-service escucha y crea usuario localmente
4. **Verificación**: GET a `/users` en ambos servicios muestra el usuario

## Ejemplos de Uso

### 📋 **Documentación API con Swagger**

Ambos microservicios incluyen documentación interactiva con Swagger:

- **Users Service**: http://localhost:3001/api/docs
- **Cart Service**: http://localhost:3002/api/docs

### Crear Usuario (Users Service)

```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "age": 30,
    "ci": "12345678"
  }'
```

### Listar Usuarios

```bash
# Users Service (usuario completo)
curl http://localhost:3001/users

# Cart Service (usuario sincronizado automáticamente)
curl http://localhost:3002/users
```

### 🔍 **Explorar APIs**

Usa Swagger UI para:
- ✅ Ver todos los endpoints disponibles
- ✅ Probar las APIs directamente desde el navegador
- ✅ Ver ejemplos de request/response
- ✅ Validar esquemas de datos

## Tecnologías Utilizadas

- **NestJS**: Framework de Node.js
- **TypeORM**: ORM para PostgreSQL
- **RabbitMQ**: Message broker para eventos
- **PostgreSQL**: Base de datos
- **Docker**: Containerización de servicios

## Características

- ✅ Arquitectura hexagonal en ambos microservicios
- ✅ Comunicación asíncrona mediante eventos
- ✅ Persistencia separada por microservicio
- ✅ Uso de librerías nativas (no módulos específicos de NestJS)
- ✅ Eventos de dominio tipados
- ✅ Separación clara de responsabilidades
- ✅ **Documentación API con Swagger**
- ✅ **Validación de datos con DTOs**
- ✅ **Documentación interactiva y testing** 