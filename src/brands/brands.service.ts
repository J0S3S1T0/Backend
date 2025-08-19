import { HttpException, Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { PrismaService } from 'src/prisma/prisma.service';



@Injectable()
export class BrandsService {
  constructor(private prisma: PrismaService){}
  async create(createBrandDto: CreateBrandDto) {
    return await this.
    prisma.
    brands.
    create({
      data: createBrandDto
    })
  }

  findAll() {
    return this.prisma.brands.findMany({
      orderBy: [{name : 'desc'}]
    })
  }

  async findOne(id: number) {
    let marcab = await this.prisma.brands.findFirst({
      where : {id : id},
      orderBy : [{name: 'asc'},
                  {id: 'desc'}
                ]
    });
    if( !marcab){
      //HttpException 
      //1. codigo de status HTTP a lanzar
      throw new HttpException(
        {
          status : 404,
          error: 'brand not found '
        }, 404
      )
    }else {
      return marcab
    }
  }

  update(id: number, updateBrandDto: UpdateBrandDto) {
    return `This action updates a #${id} brand`;
  }

  remove(id: number) {
    return `This action removes a #${id} brand`;
  }
}
