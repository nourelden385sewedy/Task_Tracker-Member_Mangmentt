using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Services;

namespace Task_Tracker_V3.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationController : ControllerBase
    {
        private readonly NotificationService _notificationService;

        public NotificationController(NotificationService notificationService)
        {
            _notificationService = notificationService;
        }

        //[HttpGet("{id}")]
        //public async Task<IActionResult> GetById(long id)
        //{
        //    var notification = await _notificationService.GetByIdAsync(id);
        //    if (notification == null) return NotFound();
        //    return Ok(notification);
        //}

        //[HttpGet("account/{accountId}")] // Run
        //public async Task<IActionResult> GetByAccountId(long accountId)
        //{
        //    return Ok(await _notificationService.GetByAccountIdAsync(accountId));
        //}

        //[HttpPost] // Run
        //public async Task<IActionResult> Create(Notification notification)
        //{
        //    await _notificationService.CreateNotificationAsync(notification);
        //    return CreatedAtAction(nameof(GetById), new { id = notification.Id }, notification);
        //}

        //[HttpPut("{id}/mark-read")]
        //public async Task<IActionResult> MarkAsRead(long id)
        //{
        //    await _notificationService.MarkAsReadAsync(id);
        //    //if (!updated) return NotFound();
        //    return NoContent();
        //}

        //[HttpDelete("{id}")]
        //public async Task<IActionResult> Delete(long id)
        //{
        //    await _notificationService.DeleteAsync(id);
        //    return Ok("Task Deleted Successfully");
        //}
    }
}
