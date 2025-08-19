using Task_Tracker_V3.Data.Models;
using System.Threading.Tasks;
using TaskItem = Task_Tracker_V3.Data.Models.Task;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Data.Repositories.Interfaces
{
    public interface ITaskRepository
    {
        Task<TaskItem?> GetByIdAsync(long id);
        Task<IEnumerable<TaskItem>> GetAllAsync();
        Task<IEnumerable<TaskItem>> GetTasksByAssignedToAsync(long accountId);
        void Add(TaskItem task);
        void Update(TaskItem task);
        void Remove(TaskItem task);
        TaskSys SaveChangesAsync();
    }
}
