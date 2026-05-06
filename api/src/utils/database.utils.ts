import { MongooseModule } from "@nestjs/mongoose";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DatabaseEnum } from "src/enums/database.enum";

export const getDatabaseConfig = (database: DatabaseEnum) => {
  switch (database) {
    
    case DatabaseEnum.MONGODB:
      return MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/rapida-quickstart');
    
    case DatabaseEnum.SQLITE:
      return TypeOrmModule.forRoot({
        type: 'sqlite',
        database: 'db.sqlite',
        synchronize: true,
        autoLoadEntities: true,
        logging: false,
      });
    
    case DatabaseEnum.POSTGRES:
      return TypeOrmModule.forRoot({
        type: 'postgres',
        url: process.env.POSTGRES_URI || 'postgres://postgres:postgres@localhost:5432/rapida-quickstart',
        synchronize: true,
        autoLoadEntities: true,
      });

    case DatabaseEnum.MYSQL:
      return TypeOrmModule.forRoot({
        type: 'mysql',
        autoLoadEntities: true,

        // ── RDS (produção/EKS) ──────────────────────────────────────────
        url: process.env.DATABASE_URL,
        synchronize: true,
        ssl: { rejectUnauthorized: false },

        // ── LOCAL (docker-compose) ──────────────────────────────────────
        // host: process.env.DB_HOST || 'mysql',
        // port: parseInt(process.env.DB_PORT || '3306'),
        // username: process.env.DB_USER || 'appuser',
        // password: process.env.DB_PASS || 'password123',
        // database: process.env.DB_NAME || 'rapida-quickstart',
        // synchronize: true,
      });
  }
};

export const getDatabaseModule = (database: DatabaseEnum, modules: { database: DatabaseEnum, module: any }[]) => {
  switch (database) {
    case DatabaseEnum.MONGODB:
      return modules.find((module) => module.database === DatabaseEnum.MONGODB);
    case DatabaseEnum.SQLITE:
      return modules.find((module) => module.database === DatabaseEnum.SQLITE);
    case DatabaseEnum.POSTGRES:
      return modules.find((module) => module.database === DatabaseEnum.POSTGRES);
    case DatabaseEnum.MYSQL:
      return modules.find((module) => module.database === DatabaseEnum.MYSQL);
  }
};