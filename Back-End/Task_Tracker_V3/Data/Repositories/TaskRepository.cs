using Task_Tracker_V3.Data.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
using TaskItem = Task_Tracker_V3.Data.Models.Task;

namespace Task_Tracker_V3.Data.Repositories
{
    public class TaskRepository : ITaskRepository
    {
        private readonly AppDbContext _context;

        public TaskRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<TaskItem?> GetByIdAsync(long id)
        {
            return await _context.Tasks.FindAsync(id);
        }

        public async Task<IEnumerable<TaskItem>> GetAllAsync()
        {
            return await _context.Tasks.ToListAsync();
        }

        public async Task<IEnumerable<TaskItem>> GetTasksByAssignedToAsync(long accountId)
        {
            return await _context.Tasks
                .Where(t => t.AssignedToId == accountId)
                .ToListAsync();
        }

        public void Add(TaskItem task)
        {
            _context.Tasks.Add(task);
        }

        public void Update(TaskItem task)
        {
            _context.Tasks.Update(task);
        }

        public void Remove(TaskItem task)
        {
            _context.Tasks.Remove(task);
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
