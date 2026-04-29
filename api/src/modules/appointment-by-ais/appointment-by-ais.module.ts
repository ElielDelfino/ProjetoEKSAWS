import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { AppointmentByAisSQLModule } from "./repositories/sql";
import { AppointmentByAisMongoDBModule } from "./repositories/mongodb";

import { AppointmentByAisService } from "./appointment-by-ais.service";
import { AppointmentByAisController } from "./appointment-by-ais.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: AppointmentByAisMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: AppointmentByAisSQLModule },
      { database: DatabaseEnum.POSTGRES, module: AppointmentByAisSQLModule },
      { database: DatabaseEnum.MYSQL, module: AppointmentByAisSQLModule },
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
  controllers: [AppointmentByAisController],
  providers: [AppointmentByAisService],
  exports: [AppointmentByAisService],
})
export class AppointmentByAisModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'appointment-by-ais*', method: RequestMethod.ALL });
  }
}