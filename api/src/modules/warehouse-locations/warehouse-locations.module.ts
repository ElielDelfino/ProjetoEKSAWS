import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { WarehouseLocationsSQLModule } from "./repositories/sql";
import { WarehouseLocationsMongoDBModule } from "./repositories/mongodb";

import { WarehouseLocationsService } from "./warehouse-locations.service";
import { WarehouseLocationsController } from "./warehouse-locations.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: WarehouseLocationsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: WarehouseLocationsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: WarehouseLocationsSQLModule },
      { database: DatabaseEnum.MYSQL, module: WarehouseLocationsSQLModule },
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
  controllers: [WarehouseLocationsController],
  providers: [WarehouseLocationsService],
  exports: [WarehouseLocationsService],
})
export class WarehouseLocationsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'warehouse-locations*', method: RequestMethod.ALL });
  }
}