import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { WhatsappMessagesSQLModule } from "./repositories/sql";
import { WhatsappMessagesMongoDBModule } from "./repositories/mongodb";

import { WhatsappMessagesService } from "./whatsapp-messages.service";
import { WhatsappMessagesController } from "./whatsapp-messages.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: WhatsappMessagesMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: WhatsappMessagesSQLModule },
      { database: DatabaseEnum.POSTGRES, module: WhatsappMessagesSQLModule },
      { database: DatabaseEnum.MYSQL, module: WhatsappMessagesSQLModule },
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
  controllers: [WhatsappMessagesController],
  providers: [WhatsappMessagesService],
  exports: [WhatsappMessagesService],
})
export class WhatsappMessagesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'whatsapp-messages*', method: RequestMethod.ALL });
  }
}