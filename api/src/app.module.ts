import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./modules/auth/auth.module";
import { ConfigModule } from "@nestjs/config";
import { ProfileModule } from "./modules/profile/profile.module";
import { CommonModule } from "./common/common.module";
import { LoggingModule } from "./common/logging/logging.module";
import { RequestLoggerModule } from "./common/middleware/request-logger.module";
import { AclModule } from "./common/middleware/acl.module";
import { OwnerModule } from "./common/interceptors/owner.module";
import { WorkspaceModule } from "./modules/workspace/workspace.module";
import { PostsModule } from "./modules/posts/posts.module";
import { RolesModule } from "./modules/roles/roles.module";
import { CleanupModule } from "./modules/cleanup/cleanup.module";
import { I18nModule, AcceptLanguageResolver, QueryResolver } from "nestjs-i18n";

import { DATABASE } from "./common/constants/database.constant";
import { getDatabaseConfig } from "./utils/database.utils";

import * as path from "path";
import { PeopleModule } from './modules/people/people.module';
import { PersonByAisModule } from './modules/person-by-ais/person-by-ais.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { HumanResourcesModule } from './modules/human-resources/human-resources.module';
import { PayrollsModule } from './modules/payrolls/payrolls.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { JobPositionsModule } from './modules/job-positions/job-positions.module';
import { CrmPeopleModule } from './modules/crm-people/crm-people.module';
import { CrmCompaniesModule } from './modules/crm-companies/crm-companies.module';
import { PayableReceivableAccountsModule } from './modules/payable-receivable-accounts/payable-receivable-accounts.module';
import { FinancesModule } from './modules/finances/finances.module';
import { BankAccountsModule } from './modules/bank-accounts/bank-accounts.module';
import { FinancialCategoriesModule } from './modules/financial-categories/financial-categories.module';
import { AssetsModule } from './modules/assets/assets.module';
import { StockInsModule } from './modules/stock-ins/stock-ins.module';
import { StockOutsModule } from './modules/stock-outs/stock-outs.module';
import { WarehouseLocationsModule } from './modules/warehouse-locations/warehouse-locations.module';
import { CartsModule } from './modules/carts/carts.module';
import { GatewayCreditCardsModule } from './modules/gateway-credit-cards/gateway-credit-cards.module';
import { PriceCotationsModule } from './modules/price-cotations/price-cotations.module';
import { ProductRentalsModule } from './modules/product-rentals/product-rentals.module';
import { ServicesModule } from './modules/services/services.module';
import { ProductsModule } from './modules/products/products.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ProjectModulesModule } from './modules/project-modules/project-modules.module';
import { ProjectFormsModule } from './modules/project-forms/project-forms.module';
import { ProjectListsModule } from './modules/project-lists/project-lists.module';
import { ProjectStepsModule } from './modules/project-steps/project-steps.module';
import { TagsModule } from './modules/tags/tags.module';
import { SkillsModule } from './modules/skills/skills.module';
import { AvailabilitySchedulesModule } from './modules/availability-schedules/availability-schedules.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { AppointmentByAisModule } from './modules/appointment-by-ais/appointment-by-ais.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { WhatsappMessagesModule } from './modules/whatsapp-messages/whatsapp-messages.module';
import { WhatsappGroupsModule } from './modules/whatsapp-groups/whatsapp-groups.module';
import { WhatsappChatHistoriesModule } from './modules/whatsapp-chat-histories/whatsapp-chat-histories.module';

@Module({
  imports: [
    // RAPIDA-V-MODULE-IMPORT-PLACEHOLDER
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    getDatabaseConfig(DATABASE),
    
    I18nModule.forRoot({
      fallbackLanguage: "en",
      loaderOptions: {
        path: path.join(__dirname, "/i18n/"),
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ["lang"] },
        AcceptLanguageResolver,
      ],
    }),
    AuthModule,
    ProfileModule,
    WorkspaceModule,
    PostsModule,
    WhatsappChatHistoriesModule,
    WhatsappGroupsModule,
    WhatsappMessagesModule,
    TasksModule,
    AppointmentByAisModule,
    AppointmentsModule,
    AvailabilitySchedulesModule,
    SkillsModule,
    TagsModule,
    ProjectStepsModule,
    ProjectListsModule,
    ProjectFormsModule,
    ProjectModulesModule,
    ProjectsModule,
    ProductsModule,
    ServicesModule,
    ProductRentalsModule,
    PriceCotationsModule,
    GatewayCreditCardsModule,
    CartsModule,
    WarehouseLocationsModule,
    StockOutsModule,
    StockInsModule,
    AssetsModule,
    FinancialCategoriesModule,
    BankAccountsModule,
    FinancesModule,
    PayableReceivableAccountsModule,
    CrmCompaniesModule,
    CrmPeopleModule,
    JobPositionsModule,
    JobsModule,
    PayrollsModule,
    HumanResourcesModule,
    CompaniesModule,
    PersonByAisModule,
    PeopleModule,
    RolesModule,
    CleanupModule,
    
    CommonModule,
    LoggingModule,
    RequestLoggerModule,
    AclModule,
    OwnerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor() {}
}
