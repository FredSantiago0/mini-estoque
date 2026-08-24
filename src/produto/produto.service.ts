import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Produto } from './entities/produto.entity';

@Injectable()
export class ProdutoService {
  constructor(private prisma: PrismaService) { }

  listarTodos() {
    return this.prisma.produto.findMany();
  }

  async buscarPorID(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id }
    });

    if (!produto)
      throw new NotFoundException(`Produto com o id: ${id} nao foi encontrado!`);

    return produto;
  }

  async criar(dados: CreateProdutoDto) {
    const produtoExistente = await this.prisma.produto.findFirst({
      where: { nome: dados.nome }
    })

    if (produtoExistente)
      throw new ConflictException("Ja existe um produto com esse nome")

    return this.prisma.produto.create({
      data: dados
    })
  }


  async atualizar(id: number, dados: UpdateProdutoDto) {
    const produto = await this.buscarPorID(id);
    const produtoExistente = await this.prisma.produto.findFirst({
      where: { nome: dados.nome}
    })

    if (produtoExistente && produtoExistente.id !== produto.id)
      throw new ConflictException("Ja existe um produto com esse nome")

    else if (produtoExistente) {
      throw new ConflictException("Ja existe um produto com esse nome")
    }
          
    return this.prisma.produto.update({
        where: { id }, data: dados
    });
  }

  async deletar(id: number) {
    await this.buscarPorID(id);

    return this.prisma.produto.delete({
      where: { id }
    });
  }
}
