import { Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { Marca } from './entities/marca.entity'

@Injectable()
 
export class MarcaService {

    //  Datos de marca:
  
  //Private:solo se pued usar al interior de la clase
   private marcas: Marca[]= [
      new Marca(1, "Ford", "Alemania" ),
      new Marca(2, "Mazda", "Japon"),
      new Marca(3, "Toyota", "Japon"),
   ] 
  create(nuevaMarca) {
    this.marcas.push(nuevaMarca);
    return nuevaMarca;
  }

  findAll() {
    return this.marcas;
  }

  findOne(id: number) {
    let MarcaABucar = 
      this.marcas.find(function(c: Marca){
        return c.id === id
    });
    return MarcaABucar;
  }

  update(id: number, updateMarcaDto: UpdateMarcaDto) {
    return `This action updates a #${id} marca`;
  }

  remove(id: number) {
    //filter: para retornar un nuevo arreglo o lista;
    //cuyos elementos cumplan con la condicion 
   this.marcas = this.marcas.filter(function(marca){
      return marca.id !== id;
    });
    return `Marca con id: ${id} eliminado`;
  }
}
