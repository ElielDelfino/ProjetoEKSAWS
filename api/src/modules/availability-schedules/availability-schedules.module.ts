import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { AvailabilitySchedulesSQLModule } from "./repositories/sql";
import { AvailabilitySchedulesMongoDBModule } from "./repositories/mongodb";

import { AvailabilitySchedulesService } from "./availability-schedules.service";
import { AvailabilitySchedulesController } from "./availability-schedules.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: AvailabilitySchedulesMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: AvailabilitySchedulesSQLModule },
      { database: DatabaseEnum.POSTGRES, module: AvailabilitySchedulesSQLModule },
      { database: DatabaseEnum.MYSQL, module: AvailabilitySchedulesSQLModule },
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
  controllers: [AvailabilitySchedulesController],
  providers: [AvailabilitySchedulesService],
  exports: [AvailabilitySchedulesService],
})
export class AvailabilitySchedulesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'availability-schedules*', method: RequestMethod.ALL });
  }
}