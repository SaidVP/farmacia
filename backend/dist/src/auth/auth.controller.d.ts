import { AuthService } from './auth.service';
import { CreateUserDto, LoginDto } from '../users/dto/user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(createUserDto: CreateUserDto): Promise<{
        user: {
            name: string;
            email: string;
            role: import("../users/schemas/user.schema").UserRole;
            loyaltyPoints: number;
            isActive: boolean;
            phone: string;
            address: string;
            avatar: string;
            lastLogin: Date;
            _id: import("mongoose").Types.ObjectId;
            $locals: Record<string, unknown>;
            $op: "save" | "validate" | "remove" | null;
            $where: Record<string, unknown>;
            baseModelName?: string;
            collection: import("mongoose").Collection;
            db: import("mongoose").Connection;
            errors?: import("mongoose").Error.ValidationError;
            isNew: boolean;
            schema: import("mongoose").Schema;
            __v: number;
        };
        token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            name: string;
            email: string;
            role: import("../users/schemas/user.schema").UserRole;
            loyaltyPoints: number;
            isActive: boolean;
            phone: string;
            address: string;
            avatar: string;
            lastLogin: Date;
            _id: import("mongoose").Types.ObjectId;
            $locals: Record<string, unknown>;
            $op: "save" | "validate" | "remove" | null;
            $where: Record<string, unknown>;
            baseModelName?: string;
            collection: import("mongoose").Collection;
            db: import("mongoose").Connection;
            errors?: import("mongoose").Error.ValidationError;
            isNew: boolean;
            schema: import("mongoose").Schema;
            __v: number;
        };
        token: string;
    }>;
    getProfile(user: any): any;
}
