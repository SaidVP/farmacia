import { UserRole } from '../schemas/user.schema';
export declare class CreateUserDto {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    phone?: string;
    address?: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class UpdateUserDto {
    name?: string;
    phone?: string;
    address?: string;
    avatar?: string;
}
