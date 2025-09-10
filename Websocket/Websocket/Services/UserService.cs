using Microsoft.EntityFrameworkCore;
using Websocket.Data;
using Websocket.Models;
using Websocket.Shared;

namespace Websocket.Services;

public class UserService : IUserService
{
    private readonly AppDbContext _context;

    public UserService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Result<List<User>>> GetAllUsersAsync()
    {
        var users = await _context.Users.ToListAsync();
        return await Result<List<User>>.SuccessAsync(users,"Lấy dữ liệu thành công!");
    }

    public async Task<Result<User?>> GetUserByIdAsync(int userId)
    {
        var user = await _context.Users.FindAsync(userId);
        if (user == null)
            return await Result<User?>.FailureAsync("Lấy dữ liệu không thành công");
        
        return await Result<User>.SuccessAsync(user,"Lấy dữ liệu thành công");
    }

    public async Task<Result<User>> RegisterUserAsync(User user)
    {
        var newUser = new User
        {
            UserName = user.UserName,
            PasswordHash = user.PasswordHash,
        };
        _context.Users.Add(newUser);
        await _context.SaveChangesAsync();

        return await Result<User>.SuccessAsync(user, "Đăng ký thành công");
    }


    public async Task<Result<User?>> AuthenticateAsync(string username, string password)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.UserName == username && u.PasswordHash == password);

        if (user == null)
            return await Result<User?>.FailureAsync("Tài khoản hoặc mật khẩu không đúng");
        
        return await Result<User>.SuccessAsync(user, "Đăng nhập thành công");
    }
}