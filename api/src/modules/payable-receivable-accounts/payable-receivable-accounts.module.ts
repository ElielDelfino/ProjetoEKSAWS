import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { PayableReceivableAccountsSQLModule } from "./repositories/sql";
import { PayableReceivableAccountsMongoDBModule } from "./repositories/mongodb";

import { PayableReceivableAccountsService } from "./payable-receivable-accounts.service";
import { PayableReceivableAccountsController } from "./payable-receivable-accounts.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: PayableReceivableAccountsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: PayableReceivableAccountsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: PayableReceivableAccountsSQLModule },
      { database: DatabaseEnum.MYSQL, module: PayableReceivableAccountsSQLModule },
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
  controllers: [PayableReceivableAccountsController],
  providers: [PayableReceivableAccountsService],
  exports: [PayableReceivableAccountsService],
})
export class PayableReceivableAccountsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'payable-receivable-accounts*', method: RequestMethod.ALL });
  }
}