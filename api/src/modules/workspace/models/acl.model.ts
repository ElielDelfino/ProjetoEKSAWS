import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class ACL {
  @ApiProperty({
    example: '123456',
    description: 'ID do usuário',
  })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({
    example: '507f1f77bcf86cd799439011',
    description: 'ID do role (referência ao módulo de Roles)',
  })
  @IsNotEmpty()
  @IsString()
  roleId: string;
}