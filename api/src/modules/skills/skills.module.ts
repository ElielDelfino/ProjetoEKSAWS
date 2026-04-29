import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { SkillsSQLModule } from "./repositories/sql";
import { SkillsMongoDBModule } from "./repositories/mongodb";

import { SkillsService } from "./skills.service";
import { SkillsController } from "./skills.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: SkillsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: SkillsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: SkillsSQLModule },
      { database: DatabaseEnum.MYSQL, module: SkillsSQLModule },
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
  controllers: [SkillsController],
  providers: [SkillsService],
  exports: [SkillsService],
})
export class SkillsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'skills*', method: RequestMethod.ALL });
  }
}