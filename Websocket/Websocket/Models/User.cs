namespace Websocket.Models;

public class User
{
        public int UserId { get; set; }
        public string UserName { get; set; } = "";
        public string PasswordHash { get; set; } = "";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}