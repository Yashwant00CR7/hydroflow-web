# MongoDB Connection Setup Instructions for Sabari Hydro Pneumatics

## 🔑 **IMPORTANT: Set Your Database Password**

You need to replace `<db_password>` in the config.env file with your actual MongoDB password.

### Steps to Connect:

1. **Update Password in config.env:**
   - Open: `backend/config/config.env`
   - Find: `DB_LINK=mongodb+srv://Yash:<db_password>@cluster0.sapi4ib.mongodb.net/sabari-hydro-pneumatics?retryWrites=true&w=majority`
   - Replace `<db_password>` with your actual MongoDB password

2. **Start Backend Server:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Seed Database with Products:**
   ```bash
   cd backend
   node seedData.js
   ```

## 🛠️ **Current Configuration:**

- **Database Name:** `sabari-hydro-pneumatics`
- **Username:** `Yash`
- **Cluster:** `cluster0.sapi4ib.mongodb.net`
- **Products Ready:** 43 hydraulics & pneumatics products
- **Environment:** Development

## 🔧 **Backend Setup Commands:**

```bash
# Navigate to backend directory
cd "D:\Downloads\Projects\Mern Stack\mern-ecommerce-CricketWeapon-Store\backend"

# Install dependencies (if not already done)
npm install

# Update your password in config.env file first!

# Start the backend server
npm run dev

# In a separate terminal, seed the database
node seedData.js
```

## ✅ **What's Been Configured:**

1. ✅ MongoDB connection string updated in `config.env`
2. ✅ Database name set to `sabari-hydro-pneumatics`
3. ✅ seedData.js configured with dotenv support
4. ✅ 43 products ready for seeding (hydraulics + pneumatics)
5. ✅ Frontend running on localhost:3000
6. ⏳ **NEXT:** Replace `<db_password>` with your actual password

## 🚨 **Security Note:**
Never commit your actual password to version control. Keep it secure and only in your local config.env file.