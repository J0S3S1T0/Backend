


//DTO:
//Dta transfer object:
import {IsNotEmpty, MinLength} from "class-validator";

export class CreateBrandDto {

    @IsNotEmpty({message: "debe estar presente el nombre de la marca"})
    @MinLength(2, {message: "dos caracteres minimo"})
    name: string;
}
