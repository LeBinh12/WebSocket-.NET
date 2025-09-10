using Microsoft.AspNetCore.Mvc;
using Websocket.Models;
using Websocket.Services;

namespace Websocket.controller;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly ChatService _chatService;

    public ChatController(ChatService chatService)
    {
        _chatService = chatService;
    }
    
    // GET: api/chat/conversation?userId1=1&userId2=2
    [HttpGet("conversation")]
    public async Task<IActionResult> GetConversation([FromQuery] int userId1, [FromQuery] int userId2)
    {
        var messages = await _chatService.GetMessagesAsync(userId1, userId2);
        return Ok(messages);
    }

    // POST: api/chat/send
    [HttpPost("send")]
    public async Task<IActionResult> SendMessage([FromBody] Message request)
    {
        if (string.IsNullOrWhiteSpace(request.Text))
            return BadRequest("Message cannot be empty");

        var message = await _chatService.SaveMessageAsync(request.FromUserId, request.ToUserId, request.Text);
        return Ok(message);
    }
}