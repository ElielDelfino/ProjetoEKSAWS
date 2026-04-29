import { PartialType } from "@nestjs/swagger";
import { CreateAssetsDto } from "./create-assets.dto";

export class UpdateAssetsDto extends PartialType(CreateAssetsDto) {}
