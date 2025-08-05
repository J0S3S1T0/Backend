import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { AsesoresModule } from './asesores/asesores.module';
import { AdministradorModule } from './administrador/administrador.module';
import { MarcaModule } from './marca/marca.module';
import { AutoModule } from './auto/auto.module';

@Module({
  imports: [CustomersModule, AsesoresModule, AdministradorModule, MarcaModule, AutoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
