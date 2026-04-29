import { Module, NestModule, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { DatabaseEnum } from "src/enums/database.enum";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { getDatabaseModule } from "src/utils/database.utils";
import { DATABASE } from "src/common/constants/database.constant";
import { ProductRentalsSQLModule } from "./repositories/sql";
import { ProductRentalsMongoDBModule } from "./repositories/mongodb";

import { ProductRentalsService } from "./product-rentals.service";
import { ProductRentalsController } from "./product-rentals.controller";

import { WorkspaceModule } from "../workspace/workspace.module";
import { AclModule } from "src/common/middleware/acl.module";
import { AclMiddleware } from "src/common/middleware/acl.middleware";

@Module({
  imports: [
    getDatabaseModule(DATABASE, [
      { database: DatabaseEnum.MONGODB, module: ProductRentalsMongoDBModule },
      { database: DatabaseEnum.SQLITE, module: ProductRentalsSQLModule },
      { database: DatabaseEnum.POSTGRES, module: ProductRentalsSQLModule },
      { database: DatabaseEnum.MYSQL, module: ProductRentalsSQLModule },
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
  controllers: [ProductRentalsController],
  providers: [ProductRentalsService],
  exports: [ProductRentalsService],
})
export class ProductRentalsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AclMiddleware)
      .forRoutes({ path: 'product-rentals*', method: RequestMethod.ALL });
  }
}