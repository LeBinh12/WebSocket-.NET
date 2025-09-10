using Microsoft.AspNetCore.Mvc;
using Websocket.Data;
using Websocket.Models;
using Websocket.Services;
using Websocket.Shared;

namespace Websocket.controller;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }
    
    // GET: api/user/get-all-users
    [HttpGet("get-all-users")]
    public async Task<Result<List<User>>> GetAllUsers()
    {
        return await _userService.GetAllUsersAsync();
    }

    
    
    // GET: api/user/{id}
    [HttpGet("{id}")]
    public async Task<Result<User?>> GetUserById(int id)
    {
        return await _userService.GetUserByIdAsync(id);
        
    }

    
    // POST: api/user/register
    [HttpPost("register")]
    public async Task<Result<User>> Register([FromBody] User user)
    {
        return await _userService.RegisterUserAsync(user);
    }
    
    // POST: api/user/authenticate
    [HttpPost("authenticate")]
    public async Task<Result<User?>> Authenticate([FromBody] User request)
    {
       return await _userService.AuthenticateAsync(request.UserName, request.PasswordHash);

    }
}