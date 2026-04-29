import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { PriceCotationsSQLModule } from "./repositories/sql";
import { PriceCotationsMongoDBModule } from "./repositories/mongodb";

import { PriceCotationsService } from "./price-cotations.service";
import { PriceCotationsController } from "./price-cotations.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: PriceCotationsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: PriceCotationsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: PriceCotationsSQLModule },
      { database: DatabaseEnum.MYSQL, module: PriceCotationsSQLModule },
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
  controllers: [PriceCotationsController],
  providers: [PriceCotationsService],
  exports: [PriceCotationsService],
})
export class PriceCotationsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'price-cotations*', method: RequestMethod.ALL });
  }
}