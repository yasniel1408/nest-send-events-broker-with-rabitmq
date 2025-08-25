#!/bin/bash

echo "🚀 Iniciando entorno de desarrollo de microservicios..."

# Verificar si Docker está ejecutándose
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker no está ejecutándose. Por favor, inicia Docker y ejecuta el script nuevamente."
    exit 1
fi

# Iniciar servicios de infraestructura
echo "📦 Iniciando servicios de infraestructura (PostgreSQL y RabbitMQ)..."
docker-compose up -d

# Esperar a que los servicios estén listos
echo "⏳ Esperando a que los servicios estén listos..."
sleep 10

# Verificar si los servicios están ejecutándose
echo "🔍 Verificando servicios..."
docker-compose ps

echo ""
echo "✅ Servicios iniciados correctamente:"
echo "   - PostgreSQL Users DB: localhost:5432"
echo "   - PostgreSQL Cart DB: localhost:5433" 
echo "   - RabbitMQ: localhost:5672"
echo "   - RabbitMQ Management UI: http://localhost:15672 (admin/admin)"
echo ""
echo "📝 Para ejecutar los microservicios:"
echo "   Terminal 1: cd users-service && npm install && npm run dev"
echo "   Terminal 2: cd cart-service && npm install && npm run dev"
echo ""
echo "🌐 URLs de los servicios:"
echo "   - Users Service: http://localhost:3001"
echo "   - Cart Service: http://localhost:3002"
echo ""
echo "📋 Documentación Swagger:"
echo "   - Users Service API: http://localhost:3001/api/docs"
echo "   - Cart Service API: http://localhost:3002/api/docs" 