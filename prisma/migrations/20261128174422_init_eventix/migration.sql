-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "rol" TEXT NOT NULL DEFAULT 'CLIENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Evento" (
    "idevento" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "fecha" DATE NOT NULL,
    "lugar" TEXT,
    "descripcion" TEXT,

    CONSTRAINT "Evento_pkey" PRIMARY KEY ("idevento")
);

-- CreateTable
CREATE TABLE "Lugar" (
    "idlugar" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "capacidad" INTEGER NOT NULL,

    CONSTRAINT "Lugar_pkey" PRIMARY KEY ("idlugar")
);

-- CreateTable
CREATE TABLE "Boleteria" (
    "idboleteria" SERIAL NOT NULL,
    "web" TEXT,
    "idevento" INTEGER NOT NULL,

    CONSTRAINT "Boleteria_pkey" PRIMARY KEY ("idboleteria")
);

-- CreateTable
CREATE TABLE "Tipo_Boleto" (
    "idtipo_boleto" SERIAL NOT NULL,
    "nombre_tipo_boleto" TEXT NOT NULL,
    "precio" DECIMAL(10,2) NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 100,
    "estado" TEXT NOT NULL DEFAULT 'Disponible',

    CONSTRAINT "Tipo_Boleto_pkey" PRIMARY KEY ("idtipo_boleto")
);

-- CreateTable
CREATE TABLE "Venta_Boleto" (
    "idventa_boleto" SERIAL NOT NULL,
    "comprador_nombre" TEXT NOT NULL,
    "comprador_correo" TEXT NOT NULL,
    "cantidad" INTEGER NOT NULL DEFAULT 1,
    "usuarioId" INTEGER,
    "idboleteria" INTEGER NOT NULL,
    "idtipo_boleto" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Venta_Boleto_pkey" PRIMARY KEY ("idventa_boleto")
);

-- CreateTable
CREATE TABLE "Pago" (
    "idpago" SERIAL NOT NULL,
    "metodo_pago" TEXT NOT NULL,
    "monto_total" DECIMAL(10,2) NOT NULL,
    "boletos_adquiridos" INTEGER NOT NULL,
    "fecha_pago" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "idventa_boleto" INTEGER NOT NULL,

    CONSTRAINT "Pago_pkey" PRIMARY KEY ("idpago")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Pago_idventa_boleto_key" ON "Pago"("idventa_boleto");

-- AddForeignKey
ALTER TABLE "Boleteria" ADD CONSTRAINT "Boleteria_idevento_fkey" FOREIGN KEY ("idevento") REFERENCES "Evento"("idevento") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Venta_Boleto" ADD CONSTRAINT "Venta_Boleto_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Venta_Boleto" ADD CONSTRAINT "Venta_Boleto_idboleteria_fkey" FOREIGN KEY ("idboleteria") REFERENCES "Boleteria"("idboleteria") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Venta_Boleto" ADD CONSTRAINT "Venta_Boleto_idtipo_boleto_fkey" FOREIGN KEY ("idtipo_boleto") REFERENCES "Tipo_Boleto"("idtipo_boleto") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pago" ADD CONSTRAINT "Pago_idventa_boleto_fkey" FOREIGN KEY ("idventa_boleto") REFERENCES "Venta_Boleto"("idventa_boleto") ON DELETE RESTRICT ON UPDATE CASCADE;
