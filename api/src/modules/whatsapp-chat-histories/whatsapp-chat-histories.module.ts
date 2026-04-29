import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { WhatsappChatHistoriesSQLModule } from "./repositories/sql";
import { WhatsappChatHistoriesMongoDBModule } from "./repositories/mongodb";

import { WhatsappChatHistoriesService } from "./whatsapp-chat-histories.service";
import { WhatsappChatHistoriesController } from "./whatsapp-chat-histories.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: WhatsappChatHistoriesMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: WhatsappChatHistoriesSQLModule },
      { database: DatabaseEnum.POSTGRES, module: WhatsappChatHistoriesSQLModule },
      { database: DatabaseEnum.MYSQL, module: WhatsappChatHistoriesSQLModule },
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
  controllers: [WhatsappChatHistoriesController],
  providers: [WhatsappChatHistoriesService],
  exports: [WhatsappChatHistoriesService],
})
export class WhatsappChatHistoriesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'whatsapp-chat-histories*', method: RequestMethod.ALL });
  }
}