import { Injectable } from '@nestjs/common';
import { CreateAutoDto } from './dto/create-auto.dto';
import { UpdateAutoDto } from './dto/update-auto.dto';
import { Auto } from './entities/auto.entity'

@Injectable()
export class AutoService {
  private Autos: Auto[]= [
        new Auto(1, "123", "porsche"),
        new Auto(2, "567", "nissan"),
        new Auto(3, "890", "renault"),    
     ] 
    create(nuevaAuto) {
      this.Autos.push(nuevaAuto);
      return nuevaAuto;
    }
  

  findAll() {
    return this.Autos;
  }

  findOne(id: number) {
      let AutoABucar = 
        this.Autos.find(function(c: Auto){
          return c.id === id
      });
      return AutoABucar;
    }

  update(id: number, updateAutoDto: UpdateAutoDto) {
    return `This action updates a #${id} auto`;
  }

 remove(id: number) {
    //filter: para retornar un nuevo arreglo o lista;
    //cuyos elementos cumplan con la condicion 
   this.Autos = this.Autos.filter(function(auto){
      return auto.id !== id;
    });
    return `Auto con id: ${id} eliminado`;
  }
}