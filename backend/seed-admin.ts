import * as mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';
import * as fs from 'fs';
import * as path from 'path';

async function seedAdmin() {
  console.log('🌱 Starting database seeding...');

  try {
    // 1. Read .env file for MongoDB URI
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

    // 2. Define schema locally for standalone run
    const userSchema = new mongoose.Schema({
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      role: { type: String, default: 'client' },
      isActive: { type: Boolean, default: true }
    });

    const User = mongoose.model('User', userSchema);

    // 3. Create Super Admin
    const adminEmail = 'admin@farmasystem.com';
    const adminExists = await User.findOne({ email: adminEmail });

    if (adminExists) {
      console.log(`⚠️ Admin user ${adminEmail} already exists!`);
    } else {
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

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connection closed.');
  }
}

seedAdmin();
