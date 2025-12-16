import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity ({name: "tb_produto"})
export class Produto{

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    sessao: string

    @IsNotEmpty()
    @Column({type: 'int', nullable: false})
    dosagem: number

    @IsNotEmpty()
    @Column({type: 'int', nullable: false})
    quantidade: number

    @UpdateDateColumn()
    data: Date

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria

}
