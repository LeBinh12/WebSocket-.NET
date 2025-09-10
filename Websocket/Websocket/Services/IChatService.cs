using Websocket.Models;

namespace Websocket.Services;

public interface IChatService
{
    Task<List<Message>> GetMessagesAsync(int userId1, int userId2);
    Task<Message> SaveMessageAsync(int fromUserId, int toUserId, string text);
}