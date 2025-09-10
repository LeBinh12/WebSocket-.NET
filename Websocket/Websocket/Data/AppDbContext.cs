using Microsoft.EntityFrameworkCore;
using Websocket.Models;

namespace Websocket.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Message> Messages => Set<Message>();  
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Map class User → table users
        modelBuilder.Entity<User>().ToTable("users");
        modelBuilder.Entity<User>(entity =>
        {
            entity.Property(u => u.UserId).HasColumnName("userid");
            entity.Property(u => u.UserName).HasColumnName("username");
            entity.Property(u => u.PasswordHash).HasColumnName("passwordhash");
            entity.Property(u => u.CreatedAt).HasColumnName("createdat");
        });
        // Map class Message → table messages
        modelBuilder.Entity<Message>().ToTable("messages");
        modelBuilder.Entity<Message>(entity =>
        {
            entity.Property(m => m.MessageId).HasColumnName("messageid");
            entity.Property(m => m.FromUserId).HasColumnName("fromuserid");
            entity.Property(m => m.ToUserId).HasColumnName("touserid");
            entity.Property(m => m.Text).HasColumnName("text");
            entity.Property(m => m.SentAt).HasColumnName("sentat");
        });

        base.OnModelCreating(modelBuilder);
    }
}