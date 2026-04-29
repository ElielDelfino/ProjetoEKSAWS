import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { ProjectModulesSQLModule } from "./repositories/sql";
import { ProjectModulesMongoDBModule } from "./repositories/mongodb";

import { ProjectModulesService } from "./project-modules.service";
import { ProjectModulesController } from "./project-modules.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: ProjectModulesMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: ProjectModulesSQLModule },
      { database: DatabaseEnum.POSTGRES, module: ProjectModulesSQLModule },
      { database: DatabaseEnum.MYSQL, module: ProjectModulesSQLModule },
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
  controllers: [ProjectModulesController],
  providers: [ProjectModulesService],
  exports: [ProjectModulesService],
})
export class ProjectModulesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'project-modules*', method: RequestMethod.ALL });
  }
}