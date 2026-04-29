import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { CrmPeopleSQLModule } from "./repositories/sql";
import { CrmPeopleMongoDBModule } from "./repositories/mongodb";

import { CrmPeopleService } from "./crm-people.service";
import { CrmPeopleController } from "./crm-people.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: CrmPeopleMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: CrmPeopleSQLModule },
      { database: DatabaseEnum.POSTGRES, module: CrmPeopleSQLModule },
      { database: DatabaseEnum.MYSQL, module: CrmPeopleSQLModule },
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
  controllers: [CrmPeopleController],
  providers: [CrmPeopleService],
  exports: [CrmPeopleService],
})
export class CrmPeopleModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'crm-people*', method: RequestMethod.ALL });
  }
}