using Websocket.Models;
using Websocket.Shared;

namespace Websocket.Services;

public interface IUserService
{
    Task<Result<List<User>>> GetAllUsersAsync();
    Task<Result<User?>> GetUserByIdAsync(int userId);
    Task<Result<User>> RegisterUserAsync(User user);
    Task<Result<User?>> AuthenticateAsync(string username, string password);
}