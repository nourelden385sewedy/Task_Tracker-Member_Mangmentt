using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Task_Tracker_V3.Services.Interfaces;

namespace Task_Tracker_V3.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;


        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var (isValid, account, roleName) = await _authService.ValidateLoginAsync(request.Email, request.Password);

            if (!isValid)
                return Unauthorized("Invalid email or password");

            return Ok(new
            {
                AccountId = account.Id,
                FullName = account.FullNameEn,
                Email = account.Email,
                Role = roleName
            });
        }
    }
}
