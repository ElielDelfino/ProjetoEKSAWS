import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { PayrollsSQLModule } from "./repositories/sql";
import { PayrollsMongoDBModule } from "./repositories/mongodb";

import { PayrollsService } from "./payrolls.service";
import { PayrollsController } from "./payrolls.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: PayrollsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: PayrollsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: PayrollsSQLModule },
      { database: DatabaseEnum.MYSQL, module: PayrollsSQLModule },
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
  controllers: [PayrollsController],
  providers: [PayrollsService],
  exports: [PayrollsService],
})
export class PayrollsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'payrolls*', method: RequestMethod.ALL });
  }
}