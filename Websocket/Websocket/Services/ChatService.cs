using Microsoft.EntityFrameworkCore;
using Websocket.Data;
using Websocket.Models;

namespace Websocket.Services;

public class ChatService : IChatService
{
    private readonly AppDbContext _context;

    public ChatService(AppDbContext context)
    {
        _context = context;
    }
    
    public async Task<List<Message>> GetMessagesAsync(int userId1, int userId2)
    {
        return await _context.Messages
            .Where(m => (m.FromUserId == userId1 && m.ToUserId == userId2) ||
                        (m.FromUserId == userId2 && m.ToUserId == userId1))
            .OrderBy(m => m.SentAt)
            .ToListAsync();
    }

    public async Task<Message> SaveMessageAsync(int fromUserId, int toUserId, string text)
    {
        var message = new Message
        {
            FromUserId = fromUserId,
            ToUserId = toUserId,
            Text = text,
            SentAt = DateTime.UtcNow
        };

        _context.Messages.Add(message);
        await _context.SaveChangesAsync();
        return message;
    }
    
}