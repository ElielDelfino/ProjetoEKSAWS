import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { PersonByAisSQLModule } from "./repositories/sql";
import { PersonByAisMongoDBModule } from "./repositories/mongodb";

import { PersonByAisService } from "./person-by-ais.service";
import { PersonByAisController } from "./person-by-ais.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: PersonByAisMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: PersonByAisSQLModule },
      { database: DatabaseEnum.POSTGRES, module: PersonByAisSQLModule },
      { database: DatabaseEnum.MYSQL, module: PersonByAisSQLModule },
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
  controllers: [PersonByAisController],
  providers: [PersonByAisService],
  exports: [PersonByAisService],
})
export class PersonByAisModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'person-by-ais*', method: RequestMethod.ALL });
  }
}