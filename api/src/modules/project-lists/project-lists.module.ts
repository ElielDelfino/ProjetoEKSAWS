import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { ProjectListsSQLModule } from "./repositories/sql";
import { ProjectListsMongoDBModule } from "./repositories/mongodb";

import { ProjectListsService } from "./project-lists.service";
import { ProjectListsController } from "./project-lists.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: ProjectListsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: ProjectListsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: ProjectListsSQLModule },
      { database: DatabaseEnum.MYSQL, module: ProjectListsSQLModule },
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
  controllers: [ProjectListsController],
  providers: [ProjectListsService],
  exports: [ProjectListsService],
})
export class ProjectListsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'project-lists*', method: RequestMethod.ALL });
  }
}