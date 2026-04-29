import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { ProjectFormsSQLModule } from "./repositories/sql";
import { ProjectFormsMongoDBModule } from "./repositories/mongodb";

import { ProjectFormsService } from "./project-forms.service";
import { ProjectFormsController } from "./project-forms.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: ProjectFormsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: ProjectFormsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: ProjectFormsSQLModule },
      { database: DatabaseEnum.MYSQL, module: ProjectFormsSQLModule },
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
  controllers: [ProjectFormsController],
  providers: [ProjectFormsService],
  exports: [ProjectFormsService],
})
export class ProjectFormsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'project-forms*', method: RequestMethod.ALL });
  }
}