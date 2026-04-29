import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { StockOutsSQLModule } from "./repositories/sql";
import { StockOutsMongoDBModule } from "./repositories/mongodb";

import { StockOutsService } from "./stock-outs.service";
import { StockOutsController } from "./stock-outs.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: StockOutsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: StockOutsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: StockOutsSQLModule },
      { database: DatabaseEnum.MYSQL, module: StockOutsSQLModule },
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
  controllers: [StockOutsController],
  providers: [StockOutsService],
  exports: [StockOutsService],
})
export class StockOutsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'stock-outs*', method: RequestMethod.ALL });
  }
}