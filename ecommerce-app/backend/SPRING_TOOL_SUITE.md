# Backend - Running in Spring Tool Suite (STS)

If you prefer to develop the backend in Spring Tool Suite instead of command line, follow these steps:

## Import Project into STS

1. **Open Spring Tool Suite**

2. **Import the project:**
   - Go to File → Import
   - Select "Existing Maven Projects"
   - Browse to: `ecommerce-app/backend`
   - Click Finish

3. **Wait for Maven to download dependencies**
   - This may take a few minutes
   - You'll see progress in the Console tab

## Configure Database Connection

1. **Update application.properties** (if needed):
   - Right-click project → Properties
   - Or edit: `src/main/resources/application.properties`

2. **Ensure MySQL is running:**
   ```
   Default: localhost:3306
   Username: root
   Password: Root
   ```

3. **Create database:**
   ```sql
   CREATE DATABASE ecommerce_db;
   ```

## Run as Spring Boot Application

### Method 1: Using STS Built-in Runner
1. Right-click on project
2. Select "Run As" → "Spring Boot App"
3. Application starts at http://localhost:8080

### Method 2: Using Run Configuration
1. Go to Run → Run Configurations
2. Create new "Spring Boot App" configuration
3. Select your project
4. Click Run

### Method 3: Using Maven
1. Open Integrated Terminal in STS
2. Run: `mvn spring-boot:run`

## Monitor Application

1. **Console Output:**
   - Watch for startup messages
   - Look for: "Tomcat started on port(s): 8080"

2. **Check logs:**
   - All logs appear in the Console tab
   - Use Log Level selector to filter messages

3. **Debug Mode:**
   - Right-click project → Debug As → Spring Boot App
   - Set breakpoints to debug code

## Stop Application

- Click the Stop button in Console tab (Red square icon)
- Or press Ctrl+C in Terminal

## Project Structure in STS

```
ecommerce-app/
└── backend/
    ├── Maven Dependencies
    ├── src/
    │   ├── main/
    │   │   ├── java/com/ecommerce/
    │   │   └── resources/
    │   └── test/
    ├── target/ (generated, can ignore)
    ├── pom.xml
    └── README.md
```

## Common STS Tasks

### Update Maven Dependencies
1. Right-click project
2. Maven → Update Project (Alt+F5)
3. Select "Force Update of Snapshots/Releases"

### Clear Build
1. Right-click project
2. Maven → Clean
3. Then Maven → Build Project

### Run Tests
1. Right-click project
2. Run As → Maven test

### View Application in Browser
1. Start the app
2. Open browser: http://localhost:8080
3. Test endpoints with Postman

## Troubleshooting in STS

### Application won't start
1. Check Console for errors
2. Update Maven: Right-click → Maven → Update Project
3. Clean build: Maven → Clean
4. Restart STS

### Port 8080 already in use
1. Open Terminal
2. Run: `netstat -ano | findstr :8080` (Windows)
3. Kill process: `taskkill /PID <PID> /F`
4. Try running again

### Database connection error
1. Check MySQL is running
2. Verify credentials in application.properties
3. Ensure database exists: `CREATE DATABASE ecommerce_db;`
4. Restart application

### Maven dependencies not downloading
1. File → Properties → Maven
2. Set Maven user settings
3. Run: Maven → Update Project

## Debugging Tips

1. **Set Breakpoints:**
   - Click on line number to set breakpoint
   - Run in Debug mode

2. **View Variables:**
   - Step through code
   - Right-click variable → Inspect

3. **View Logs:**
   - All logs in Console tab
   - Filter by log level

4. **Test Endpoints:**
   - Use Postman or REST Client
   - Backend runs at http://localhost:8080/api

## Next Steps

1. ✅ Start backend in STS
2. ⏭️ Open terminal and run frontend: `cd frontend && npm start`
3. ⏭️ Frontend will open at http://localhost:3000
4. ⏭️ Login with demo credentials

## Demo Credentials

```
Admin:
Email: admin@example.com
Password: admin123

User:
Email: user@example.com
Password: user123
```

(Create these by signing up through frontend first, or insert into database)

---

Happy coding in Spring Tool Suite! 🚀
