using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Task_Tracker_V3.Services;
using TaskItem = Task_Tracker_V3.Data.Models.Task;

namespace Task_Tracker_V3.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TaskController : ControllerBase
    {
        private readonly TaskService _taskService;

        public TaskController(TaskService taskService)
        {
            _taskService = taskService;
        }


        [HttpGet("user-id/{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var task = await _taskService.GetByIdAsync(id);
            if (task == null) return NotFound();
            return Ok(task);
        }

        [HttpGet("GetAll/")]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _taskService.GetAllAsync());
        }

        [HttpGet("assigned-to/{accountId}")]
        public async Task<IActionResult> GetTasksByAssignedTo(long accountId) // edit on the route to 
        {
            return Ok(await _taskService.GetByAssignedToAsync(accountId));
        }

        [HttpPost("create/{task}/{id}")]
        public async Task<IActionResult> Create(TaskItem task, long id)
        {
            await _taskService.CreateAsync(task, id);
            return CreatedAtAction(nameof(GetById), new { id = task.Id }, task);
        }

        [HttpPut("update/{id}")]
        public async Task<IActionResult> Update(long id, TaskItem task)
        {
            if (id != task.Id) return BadRequest();
            await _taskService.UpdateAsync(task);
            // if (!updated) return NotFound();
            return NoContent();
        }

        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            //var deleted = await _taskService.DeleteAsync(id);
            await _taskService.DeleteAsync(id);
            //if (!deleted) return NotFound();
            return NoContent();
        }
    }
}
