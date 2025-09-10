using Microsoft.EntityFrameworkCore;
using Websocket.Data;
using Websocket.Services;
using Websocket.WebSockets;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy => policy
            .WithOrigins("http://localhost:5173") // domain frontend
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()
    );
});

// Đăng ký DbContext (PostgreSQL)
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Đăng ký DI cho service
builder.Services.AddSingleton<WebSocketConnectionManager>();
builder.Services.AddScoped<ChatService>();
builder.Services.AddSingleton<WebSocketHandler>();

builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IChatService, ChatService>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "Websocket  API",
        Version = "v1"
    });
});
var app = builder.Build();

app.UseDeveloperExceptionPage();
app.UseCors("AllowFrontend");

// Routing
app.UseRouting();

// Map API Controller
app.MapControllers();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Websocket API v1");
    });
}

// Khởi chạy WebSocket Server
var wsHandler = app.Services.GetRequiredService<WebSocketHandler>();
wsHandler.StartServer("ws://0.0.0.0:8181");

app.Run();