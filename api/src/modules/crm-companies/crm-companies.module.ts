import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { CrmCompaniesSQLModule } from "./repositories/sql";
import { CrmCompaniesMongoDBModule } from "./repositories/mongodb";

import { CrmCompaniesService } from "./crm-companies.service";
import { CrmCompaniesController } from "./crm-companies.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: CrmCompaniesMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: CrmCompaniesSQLModule },
      { database: DatabaseEnum.POSTGRES, module: CrmCompaniesSQLModule },
      { database: DatabaseEnum.MYSQL, module: CrmCompaniesSQLModule },
    ]),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const jwtSecret = configService.get<string>('JWT_SECRET');

        if (!jwtSecret) {
          throw new Error(
            '❌ CRITICAL FAILURE: JWT_SECRET is not defined in .env!',
          );
        }

        return {
          secret: jwtSecret,
          signOptions: { expiresIn: '24h' },
        };
      },
    }),

    WorkspaceModule,
    AclModule,
  ],
  controllers: [CrmCompaniesController],
  providers: [CrmCompaniesService],
  exports: [CrmCompaniesService],
})
export class CrmCompaniesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'crm-companies*', method: RequestMethod.ALL });
  }
}