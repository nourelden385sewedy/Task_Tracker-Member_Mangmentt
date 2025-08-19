# Task Tracker Backend Blueprint - ASP.NET Core Web API

## Overview
This document outlines the backend architecture and implementation plan for the Task Tracker application using ASP.NET Core Web API, a school-based task management system.

## Technology Stack
- **Runtime**: .NET 8.0
- **Framework**: ASP.NET Core Web API
- **Database**: SQL Server (primary) + Redis (caching)
- **ORM**: Entity Framework Core
- **Authentication**: JWT (JSON Web Tokens) + ASP.NET Core Identity
- **Validation**: FluentValidation
- **Testing**: xUnit + Moq
- **Documentation**: Swagger/OpenAPI
- **Deployment**: Docker + IIS/Azure

## Project Structure
```
TaskTracker.API/
├── Controllers/           # API Controllers
├── Models/               # View Models and DTOs
├── Services/             # Business Logic Services
├── Data/                 # Data Access Layer
│   ├── Entities/         # Entity Framework Entities
│   ├── Repositories/     # Repository Pattern
│   └── Context/          # DbContext
├── Middleware/           # Custom Middleware
├── Extensions/           # Service Extensions
├── Configuration/        # App Settings
├── Utilities/            # Helper Classes
├── Program.cs            # Application Entry Point
└── appsettings.json      # Configuration
```

## Database Schema

### Users Table
```sql
CREATE TABLE [dbo].[Users] (
    [Id] NVARCHAR(450) NOT NULL,
    [UserName] NVARCHAR(256) NULL,
    [NormalizedUserName] NVARCHAR(256) NULL,
    [Email] NVARCHAR(256) NULL,
    [NormalizedEmail] NVARCHAR(256) NULL,
    [EmailConfirmed] BIT NOT NULL,
    [PasswordHash] NVARCHAR(MAX) NULL,
    [SecurityStamp] NVARCHAR(MAX) NULL,
    [ConcurrencyStamp] NVARCHAR(MAX) NULL,
    [PhoneNumber] NVARCHAR(MAX) NULL,
    [PhoneNumberConfirmed] BIT NOT NULL,
    [TwoFactorEnabled] BIT NOT NULL,
    [LockoutEnd] DATETIMEOFFSET NULL,
    [LockoutEnabled] BIT NOT NULL,
    [AccessFailedCount] INT NOT NULL,
    [FirstName] NVARCHAR(100) NOT NULL,
    [LastName] NVARCHAR(100) NOT NULL,
    [Department] NVARCHAR(100) NULL,
    [ProfilePicture] NVARCHAR(500) NULL,
    [Specialization] NVARCHAR(100) NULL,
    [Role] INT NOT NULL DEFAULT 1, -- 1: Student, 2: Teacher, 3: Admin
    [Status] NVARCHAR(20) DEFAULT 'Active',
    [JoinedDate] DATETIME2 NOT NULL DEFAULT GETDATE(),
    [CreatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT [PK_Users] PRIMARY KEY ([Id])
);
```

### Tasks Table
```sql
CREATE TABLE [dbo].[Tasks] (
    [Id] INT IDENTITY(1,1) NOT NULL,
    [Title] NVARCHAR(200) NOT NULL,
    [Description] NVARCHAR(MAX) NULL,
    [Status] NVARCHAR(20) NOT NULL DEFAULT 'Not Started',
    [Priority] NVARCHAR(20) NOT NULL DEFAULT 'Medium',
    [EffortLevel] NVARCHAR(20) NOT NULL DEFAULT 'Medium',
    [DueDate] DATETIME2 NULL,
    [BeginDate] DATETIME2 NOT NULL DEFAULT GETDATE(),
    [AssignedById] NVARCHAR(450) NULL,
    [AssignedToId] NVARCHAR(450) NULL,
    [Duration] NVARCHAR(100) NULL,
    [CreatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT [PK_Tasks] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_Tasks_Users_AssignedById] FOREIGN KEY ([AssignedById]) REFERENCES [dbo].[Users] ([Id]),
    CONSTRAINT [FK_Tasks_Users_AssignedToId] FOREIGN KEY ([AssignedToId]) REFERENCES [dbo].[Users] ([Id])
);
```

### Notifications Table
```sql
CREATE TABLE [dbo].[Notifications] (
    [Id] INT IDENTITY(1,1) NOT NULL,
    [Title] NVARCHAR(200) NOT NULL,
    [Description] NVARCHAR(MAX) NULL,
    [Type] NVARCHAR(50) NOT NULL,
    [Status] NVARCHAR(20) NOT NULL DEFAULT 'Unread',
    [UserId] NVARCHAR(450) NOT NULL,
    [RelatedId] INT NULL,
    [ReadAt] DATETIME2 NULL,
    [CreatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT [PK_Notifications] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_Notifications_Users_UserId] FOREIGN KEY ([UserId]) REFERENCES [dbo].[Users] ([Id])
);
```

### Task Comments Table
```sql
CREATE TABLE [dbo].[TaskComments] (
    [Id] INT IDENTITY(1,1) NOT NULL,
    [TaskId] INT NOT NULL,
    [UserId] NVARCHAR(450) NOT NULL,
    [Comment] NVARCHAR(MAX) NOT NULL,
    [CreatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT [PK_TaskComments] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_TaskComments_Tasks_TaskId] FOREIGN KEY ([TaskId]) REFERENCES [dbo].[Tasks] ([Id]) ON DELETE CASCADE,
    CONSTRAINT [FK_TaskComments_Users_UserId] FOREIGN KEY ([UserId]) REFERENCES [dbo].[Users] ([Id])
);
```

### Task Attachments Table
```sql
CREATE TABLE [dbo].[TaskAttachments] (
    [Id] INT IDENTITY(1,1) NOT NULL,
    [TaskId] INT NOT NULL,
    [FileName] NVARCHAR(255) NOT NULL,
    [FilePath] NVARCHAR(500) NOT NULL,
    [FileSize] BIGINT NULL,
    [MimeType] NVARCHAR(100) NULL,
    [UploadedById] NVARCHAR(450) NOT NULL,
    [CreatedAt] DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT [PK_TaskAttachments] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_TaskAttachments_Tasks_TaskId] FOREIGN KEY ([TaskId]) REFERENCES [dbo].[Tasks] ([Id]) ON DELETE CASCADE,
    CONSTRAINT [FK_TaskAttachments_Users_UploadedById] FOREIGN KEY ([UploadedById]) REFERENCES [dbo].[Users] ([Id])
);
```

## API Endpoints

### Authentication
```
POST   /api/auth/register     # User registration
POST   /api/auth/login        # User login
POST   /api/auth/refresh      # Refresh token
POST   /api/auth/logout       # User logout
POST   /api/auth/forgot-password # Forgot password
POST   /api/auth/reset-password  # Reset password
```

### Users
```
GET    /api/users             # Get all users (admin only)
GET    /api/users/{id}        # Get user by ID
PUT    /api/users/{id}        # Update user
DELETE /api/users/{id}        # Delete user (admin only)
GET    /api/users/{id}/tasks  # Get tasks assigned to user
GET    /api/profile           # Get current user profile
PUT    /api/profile           # Update current user profile
```

### Tasks
```
GET    /api/tasks             # Get all tasks (with filters)
GET    /api/tasks/{id}        # Get task by ID
POST   /api/tasks             # Create new task
PUT    /api/tasks/{id}        # Update task
DELETE /api/tasks/{id}        # Delete task
GET    /api/tasks/{id}/comments # Get task comments
POST   /api/tasks/{id}/comments # Add comment to task
```

### Notifications
```
GET    /api/notifications     # Get user notifications
PUT    /api/notifications/{id}/read # Mark notification as read
DELETE /api/notifications/{id} # Delete notification
```

## Entity Models

### User Entity
```csharp
public class ApplicationUser : IdentityUser
{
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Department { get; set; }
    public string ProfilePicture { get; set; }
    public string Specialization { get; set; }
    public UserRole Role { get; set; }
    public UserStatus Status { get; set; }
    public DateTime JoinedDate { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public virtual ICollection<Task> AssignedTasks { get; set; }
    public virtual ICollection<Task> CreatedTasks { get; set; }
    public virtual ICollection<Notification> Notifications { get; set; }
    public virtual ICollection<TaskComment> Comments { get; set; }
}

public enum UserRole
{
    Student = 1,
    Teacher = 2,
    Admin = 3
}

public enum UserStatus
{
    Active,
    Inactive,
    Suspended
}
```

### Task Entity
```csharp
public class Task
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public TaskStatus Status { get; set; }
    public TaskPriority Priority { get; set; }
    public TaskEffortLevel EffortLevel { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime BeginDate { get; set; }
    public string AssignedById { get; set; }
    public string AssignedToId { get; set; }
    public string Duration { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public virtual ApplicationUser AssignedBy { get; set; }
    public virtual ApplicationUser AssignedTo { get; set; }
    public virtual ICollection<TaskComment> Comments { get; set; }
    public virtual ICollection<TaskAttachment> Attachments { get; set; }
}

public enum TaskStatus
{
    NotStarted,
    InProgress,
    Completed,
    OnHold,
    Cancelled
}

public enum TaskPriority
{
    Low,
    Medium,
    High,
    Urgent
}

public enum TaskEffortLevel
{
    Low,
    Medium,
    High
}
```

## Service Layer

### User Service
```csharp
public interface IUserService
{
    Task<IEnumerable<UserDto>> GetAllUsersAsync();
    Task<UserDto> GetUserByIdAsync(string id);
    Task<UserDto> GetCurrentUserAsync();
    Task<UserDto> UpdateUserAsync(string id, UpdateUserDto updateDto);
    Task<bool> DeleteUserAsync(string id);
    Task<IEnumerable<TaskDto>> GetUserTasksAsync(string userId);
}

public class UserService : IUserService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IMapper _mapper;
    private readonly ITaskRepository _taskRepository;

    public UserService(UserManager<ApplicationUser> userManager, IMapper mapper, ITaskRepository taskRepository)
    {
        _userManager = userManager;
        _mapper = mapper;
        _taskRepository = taskRepository;
    }

    // Implementation methods...
}
```

### Task Service
```csharp
public interface ITaskService
{
    Task<IEnumerable<TaskDto>> GetAllTasksAsync(TaskFilterDto filter);
    Task<TaskDto> GetTaskByIdAsync(int id);
    Task<TaskDto> CreateTaskAsync(CreateTaskDto createDto);
    Task<TaskDto> UpdateTaskAsync(int id, UpdateTaskDto updateDto);
    Task<bool> DeleteTaskAsync(int id);
    Task<IEnumerable<TaskDto>> GetTasksByUserAsync(string userId);
}
```

## Authentication & Authorization

### JWT Configuration
```csharp
// Program.cs
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
    };
});
```

### Role-Based Authorization
```csharp
[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    // Admin-only endpoints
}

[Authorize(Roles = "Teacher,Admin")]
[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    // Teacher and Admin endpoints
}
```

## Middleware Stack

1. **Exception Handling** - Global exception handler
2. **Request Logging** - Serilog integration
3. **CORS** - Cross-origin resource sharing
4. **Authentication** - JWT token validation
5. **Authorization** - Role-based access control
6. **Validation** - FluentValidation
7. **Rate Limiting** - ASP.NET Core rate limiting
8. **Compression** - Response compression

## Security Features

- **Password Hashing**: ASP.NET Core Identity with bcrypt
- **JWT Expiration**: Configurable token lifetime
- **Rate Limiting**: Built-in ASP.NET Core rate limiting
- **Input Validation**: FluentValidation with custom rules
- **SQL Injection Protection**: Entity Framework parameterized queries
- **XSS Protection**: Content Security Policy headers
- **CSRF Protection**: Built-in ASP.NET Core CSRF protection

## Error Handling

### Global Exception Handler
```csharp
public class GlobalExceptionHandler : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        var (statusCode, message) = exception switch
        {
            ValidationException => (StatusCodes.Status400BadRequest, "Validation failed"),
            NotFoundException => (StatusCodes.Status404NotFound, "Resource not found"),
            UnauthorizedAccessException => (StatusCodes.Status401Unauthorized, "Unauthorized"),
            _ => (StatusCodes.Status500InternalServerError, "An error occurred")
        };

        var response = new ErrorResponse
        {
            Message = message,
            StatusCode = statusCode,
            Timestamp = DateTime.UtcNow
        };

        httpContext.Response.StatusCode = statusCode;
        await httpContext.Response.WriteAsJsonAsync(response, cancellationToken);
        return true;
    }
}
```

## File Upload

### File Service
```csharp
public interface IFileService
{
    Task<string> UploadFileAsync(IFormFile file, string folder);
    Task<bool> DeleteFileAsync(string filePath);
    Task<FileStream> DownloadFileAsync(string filePath);
}

public class FileService : IFileService
{
    private readonly string _uploadPath;
    private readonly IConfiguration _configuration;

    public FileService(IConfiguration configuration)
    {
        _configuration = configuration;
        _uploadPath = _configuration["FileUpload:Path"];
    }

    // Implementation methods...
}
```

## Caching Strategy

### Redis Cache Service
```csharp
public interface ICacheService
{
    Task<T> GetAsync<T>(string key);
    Task SetAsync<T>(string key, T value, TimeSpan? expiry = null);
    Task RemoveAsync(string key);
    Task<bool> ExistsAsync(string key);
}

public class RedisCacheService : ICacheService
{
    private readonly IDistributedCache _cache;
    private readonly ILogger<RedisCacheService> _logger;

    // Implementation methods...
}
```

## Testing Strategy

### Unit Tests
```csharp
[Fact]
public async Task CreateTask_WithValidData_ReturnsTaskDto()
{
    // Arrange
    var createDto = new CreateTaskDto { Title = "Test Task" };
    var expectedTask = new Task { Id = 1, Title = "Test Task" };
    
    _mockTaskRepository.Setup(x => x.CreateAsync(It.IsAny<Task>()))
        .ReturnsAsync(expectedTask);
    
    // Act
    var result = await _taskService.CreateTaskAsync(createDto);
    
    // Assert
    Assert.NotNull(result);
    Assert.Equal("Test Task", result.Title);
}
```

## Performance Considerations

- **Async/Await**: All database operations are async
- **Pagination**: API endpoints support pagination
- **Caching**: Redis caching for frequently accessed data
- **Compression**: Response compression enabled
- **Connection Pooling**: Entity Framework connection pooling

## Configuration

### appsettings.json
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=TaskTracker;Trusted_Connection=true;",
    "RedisConnection": "localhost:6379"
  },
  "Jwt": {
    "Key": "your-super-secret-key-here",
    "Issuer": "TaskTracker",
    "Audience": "TaskTrackerUsers",
    "ExpiryInMinutes": 1440
  },
  "FileUpload": {
    "Path": "uploads",
    "MaxSizeInMB": 10,
    "AllowedExtensions": [".jpg", ".png", ".pdf", ".doc"]
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

## Deployment

### Docker Configuration
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["TaskTracker.API/TaskTracker.API.csproj", "TaskTracker.API/"]
RUN dotnet restore "TaskTracker.API/TaskTracker.API.csproj"
COPY . .
WORKDIR "/src/TaskTracker.API"
RUN dotnet build "TaskTracker.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "TaskTracker.API.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "TaskTracker.API.dll"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "5000:80"
    depends_on:
      - db
      - redis
    environment:
      - ConnectionStrings__DefaultConnection=Server=db;Database=TaskTracker;User=sa;Password=YourPassword123!
      - ConnectionStrings__RedisConnection=redis:6379

  db:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      - ACCEPT_EULA=Y
      - SA_PASSWORD=YourPassword123!
    ports:
      - "1433:1433"

  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
```

## Development Timeline

### Phase 1 (Week 1-2)
- Project setup with ASP.NET Core Web API
- Entity Framework Core configuration
- Basic authentication with JWT
- Database schema creation

### Phase 2 (Week 3-4)
- Core API endpoints implementation
- User management and authorization
- Task CRUD operations
- Repository pattern implementation

### Phase 3 (Week 5-6)
- Notification system
- File upload functionality
- Caching implementation
- API documentation with Swagger

### Phase 4 (Week 7-8)
- Testing implementation
- Performance optimization
- Security hardening
- Deployment preparation

## Getting Started

1. **Prerequisites**
   - .NET 8.0 SDK
   - SQL Server (or SQL Server Express)
   - Redis (optional for development)

2. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd TaskTracker.API
   dotnet restore
   ```

3. **Database Setup**
   ```bash
   dotnet ef database update
   ```

4. **Run Application**
   ```bash
   dotnet run
   ```

5. **Access Swagger**
   Navigate to `https://localhost:5001/swagger`

## Contributing

- Follow C# coding conventions
- Use async/await for all async operations
- Write unit tests for new features
- Update API documentation
- Use conventional commit messages
- Create pull requests for review
