using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Services;

namespace Task_Tracker_V3.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly AccountService _accountService;

        public AccountController(AccountService accountService)
        {
            _accountService = accountService;
        }

        [HttpGet("get-by-id{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var account = await _accountService.GetByIdAsync(id);
            if (account == null) return NotFound();
            return Ok(account);
        }

        [HttpGet("GetAll")]
        public async Task<IActionResult> GetAll()
        {
            var account = await _accountService.GetAllAsync();
            return Ok(account);
        }

        // Create Account (not required in the system now)
        /*[HttpPost]
        public async Task<IActionResult> Create(Account account)
        {
            await _accountService.CreateAsync(account);
            return CreatedAtAction(nameof(GetById), new { id = account.Id }, account);
        }*/

        // Update Account (not required in the system now)
        /*[HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, Account account)
        {
            if (id != account.Id) return BadRequest();
            var updated = await _accountService.UpdateAsync(account);
            if (!updated) return NotFound();
            return NoContent();
        }*/

        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            await _accountService.DeleteAsync(id);
            return NoContent();
        }

        [HttpPost("LoginAuth{email}/{password}")]
        public async Task<IActionResult> LoginAuth(string email, string password)
        {
            var acc = await _accountService.GetByEmailAsync(email);

            if (acc == null) return BadRequest("User Not Found with this Email," +
                "Please Check the Email Again");

            if (acc.PasswordHash == password)
            {
                return BadRequest("Password is not Correct" + "Try Again");
            }

            return Ok(acc);
        } 
    }
}
