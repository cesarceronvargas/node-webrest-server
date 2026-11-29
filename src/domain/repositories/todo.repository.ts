import type { TodoEntity } from "../entities/todo.entity.js";
import { CreateTodoDto } from '../dtos/todos/create-todo.dto.js';
import { UpdateTodoDto } from '../dtos/todos/update-todo.dto.js';


export abstract class TodoRepository{

    abstract create( createTodoDto: CreateTodoDto ): Promise<TodoEntity>;

    //todo paginacion
    abstract getAll(): Promise<TodoEntity[]>;

    abstract findById( id: number ): Promise<TodoEntity>;
    abstract updateById( updateTodoDto: UpdateTodoDto ): Promise<TodoEntity>;
    abstract deleteById( id: number ): Promise<TodoEntity>;
    
}