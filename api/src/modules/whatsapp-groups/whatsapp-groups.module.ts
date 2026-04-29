import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { WhatsappGroupsSQLModule } from "./repositories/sql";
import { WhatsappGroupsMongoDBModule } from "./repositories/mongodb";

import { WhatsappGroupsService } from "./whatsapp-groups.service";
import { WhatsappGroupsController } from "./whatsapp-groups.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: WhatsappGroupsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: WhatsappGroupsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: WhatsappGroupsSQLModule },
      { database: DatabaseEnum.MYSQL, module: WhatsappGroupsSQLModule },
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
  controllers: [WhatsappGroupsController],
  providers: [WhatsappGroupsService],
  exports: [WhatsappGroupsService],
})
export class WhatsappGroupsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'whatsapp-groups*', method: RequestMethod.ALL });
  }
}