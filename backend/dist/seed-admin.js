"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = __importStar(require("mongoose"));
const bcrypt = __importStar(require("bcryptjs"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
async function seedAdmin() {
    console.log('🌱 Starting database seeding...');
    try {
        const envPath = path.resolve(__dirname, '.env');
        let uri = '';
        if (fs.existsSync(envPath)) {
            const envContent = fs.readFileSync(envPath, 'utf8');
            const uriMatch = envContent.match(/MONGODB_URI=(.*)/);
            if (uriMatch && uriMatch[1]) {
                uri = uriMatch[1].trim();
            }
        }
        if (!uri) {
            console.log('⚠️ Could not find MONGODB_URI in .env, falling back to localhost...');
            uri = 'mongodb://localhost:27017/farmasystem';
        }
        console.log(`📡 Connecting to MongoDB...`);
        await mongoose.connect(uri);
        console.log('✅ Connected to database.');
        const userSchema = new mongoose.Schema({
            name: { type: String, required: true },
            email: { type: String, required: true, unique: true },
            password: { type: String, required: true },
            role: { type: String, default: 'client' },
            isActive: { type: Boolean, default: true }
        });
        const User = mongoose.model('User', userSchema);
        const adminEmail = 'admin@farmasystem.com';
        const adminExists = await User.findOne({ email: adminEmail });
        if (adminExists) {
            console.log(`⚠️ Admin user ${adminEmail} already exists!`);
        }
        else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            await User.create({
                name: 'Super Administrador',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin',
                isActive: true,
            });
            console.log(`🎉 Super Admin created successfully!`);
            console.log(`   Email: ${adminEmail}`);
            console.log(`   Password: admin123`);
        }
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
    }
    finally {
        await mongoose.disconnect();
        console.log('🔌 Connection closed.');
    }
}
seedAdmin();
//# sourceMappingURL=seed-admin.js.map