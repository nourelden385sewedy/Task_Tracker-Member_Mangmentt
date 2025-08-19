using Microsoft.EntityFrameworkCore;
using Task_Tracker_V3.Data;
using Task_Tracker_V3.Data.Repositories;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using Task_Tracker_V3.Services;
using Task_Tracker_V3.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// 1. DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


// 2. Repositories
builder.Services.AddScoped<IAccountRepository, AccountRepository>();
builder.Services.AddScoped<ITaskRepository, TaskRepository>();
builder.Services.AddScoped<INotificationRepository, NotificationRepository>();
builder.Services.AddScoped<IStatusRepository, StatusRepository>();
builder.Services.AddScoped<ILoginRepository, LoginRepository>();
builder.Services.AddScoped<IRoleRepository, RoleRepository>();


// 3. Services
builder.Services.AddScoped<AccountService>();
builder.Services.AddScoped<TaskService>();
builder.Services.AddScoped<NotificationService>();
builder.Services.AddScoped<StatusService>();
builder.Services.AddScoped<IAuthService, AuthService>();


// 4. Controllers
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 5. React App Using CORS (This defines the policy)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// --- THIS IS THE CRITICAL FIX ---
// This line tells your application to USE the CORS policy that you defined above.
// It must be placed here, before UseAuthorization.
app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();


// EF migration to get only the required table from the database
/*
Scaffold-DbContext "Server=DESKTOP-119;Database=ElsewedySchoolSys;Trusted_Connection=True;TrustServerCertificate=True;" 
Microsoft.EntityFrameworkCore.SqlServer -Tables Status,Roles,Account,Login,Task,Notifications 
-OutputDir Models -ContextDir Data -Context AppDbContext 
*/