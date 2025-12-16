import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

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

}
