import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { GatewayCreditCardsSQLModule } from "./repositories/sql";
import { GatewayCreditCardsMongoDBModule } from "./repositories/mongodb";

import { GatewayCreditCardsService } from "./gateway-credit-cards.service";
import { GatewayCreditCardsController } from "./gateway-credit-cards.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: GatewayCreditCardsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: GatewayCreditCardsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: GatewayCreditCardsSQLModule },
      { database: DatabaseEnum.MYSQL, module: GatewayCreditCardsSQLModule },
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
  controllers: [GatewayCreditCardsController],
  providers: [GatewayCreditCardsService],
  exports: [GatewayCreditCardsService],
})
export class GatewayCreditCardsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'gateway-credit-cards*', method: RequestMethod.ALL });
  }
}