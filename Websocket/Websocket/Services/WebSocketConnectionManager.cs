using Fleck;

namespace Websocket.Services;

public class WebSocketConnectionManager
{
    private readonly Dictionary<int,IWebSocketConnection> _connections = new();

    
    public void AddConnection(int userId, IWebSocketConnection connection)
    {
        _connections[userId] = connection; 
    }


    public void RemoveConnection(int userId)
    {
        _connections.Remove(userId);
    }

    public IWebSocketConnection? GetConnection(int userId)
    {
        return _connections.TryGetValue(userId, out var conn) ? conn : null;
    }

    public IEnumerable<IWebSocketConnection> GetAllConnections()
    {
        return _connections.Values;
    }
}