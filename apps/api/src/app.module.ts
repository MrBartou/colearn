import { Module } from '@nestjs/common';
import { AgendaModule } from './agenda/agenda.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { ContractsModule } from './contracts/contracts.module';
// import { CrmModule } from './crm/crm.module';
// import { FinanceModule } from './finance/finance.module';
import { PrismaModule } from './prisma/prisma.module';
// import { ProjectsModule } from './projects/projects.module';

@Module({
  imports: [
    PrismaModule,
    // CrmModule,
    // ProjectsModule,
    AgendaModule,
    // FinanceModule,
    // ContractsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
