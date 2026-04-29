import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { ProjectStepsSQLModule } from "./repositories/sql";
import { ProjectStepsMongoDBModule } from "./repositories/mongodb";

import { ProjectStepsService } from "./project-steps.service";
import { ProjectStepsController } from "./project-steps.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: ProjectStepsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: ProjectStepsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: ProjectStepsSQLModule },
      { database: DatabaseEnum.MYSQL, module: ProjectStepsSQLModule },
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
  controllers: [ProjectStepsController],
  providers: [ProjectStepsService],
  exports: [ProjectStepsService],
})
export class ProjectStepsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'project-steps*', method: RequestMethod.ALL });
  }
}