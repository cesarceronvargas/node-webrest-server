

import type { Request, Response } from 'express';
import { prisma } from '../../data/postgres/index.js';
import { CreateTodoDto, UpdateTodoDto } from '../../domain/dtos/index.js';
import { TodoRepository } from '../../domain/repositories/todo.repository.js';


export class TodosController{

    //* DI dependencies injectios
    constructor(
        private readonly TodoRepository: TodoRepository
    ){}

    public getTodos = async(req: Request, res: Response) => {
        const todos = await this.TodoRepository.getAll();
        return res.json(todos);
    }

    public getTodoById = async(req: Request<{ id: string }>, res: Response) => {
        const id = +req.params.id;
        try{
            const todo = await this.TodoRepository.findById(id);
            res.json(todo);
        }catch(error){
            res.status(400).json({error});
        }
    }

    public createTodo = async(req: Request, res: Response) => {
        const [error, createTodoDto] = CreateTodoDto.create(req.body);
        if ( error ) return res.status(400).json({error});

        const todo = await this.TodoRepository.create( createTodoDto! );
        res.json( todo );
        
    }


    public updateTodo = async(req: Request<{ id: string }>, res: Response) => {
        const id = +req.params.id;
        const [error, updateTodoDto] = UpdateTodoDto.create({...req.body, id});
        if ( error ) return res.status(400).json({ error });
        
        const updateTodo = await this.TodoRepository.updateById( updateTodoDto! );

        return res.json( updateTodo);
    }


    public deleteTodo = async(req: Request<{ id: string }>, res: Response) => {

        const id = +req.params.id;
        const deletedTodo = await this.TodoRepository.deleteById(id);
        res.json(this.deleteTodo);

    }

}