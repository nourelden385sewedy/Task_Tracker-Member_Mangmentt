using TaskItem = Task_Tracker_V3.Data.Models.Task;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using TaskSys = System.Threading.Tasks.Task;
using Task_Tracker_V3.Data.Models;

namespace Task_Tracker_V3.Services
{
    public class TaskService
    {

        private readonly ITaskRepository _taskRepo;
        private readonly NotificationService _notificationService;

        public TaskService(ITaskRepository taskRepo, NotificationService notificationService)
        {
            _taskRepo = taskRepo;
            _notificationService = notificationService;
        }

        public async Task<TaskItem?> GetByIdAsync(long id)
        {
            return await _taskRepo.GetByIdAsync(id);
        }

        public async Task<IEnumerable<TaskItem>> GetAllAsync()
        {
            return await _taskRepo.GetAllAsync();
        }

        public async Task<IEnumerable<TaskItem>> GetByAssignedToAsync(long accountId)
        {
            return await _taskRepo.GetTasksByAssignedToAsync(accountId);
        }

        public async TaskSys CreateAsync(TaskItem task, long assignedToId)
        {
            task.AssignedToId = assignedToId;

            _taskRepo.Add(task);
            await _taskRepo.SaveChangesAsync();

            await _notificationService.CreateNotificationAsync(assignedToId);
        }

        public async TaskSys UpdateAsync(TaskItem task)
        {
            _taskRepo.Update(task);
            await _taskRepo.SaveChangesAsync();
        }

        public async TaskSys DeleteAsync(long id)
        {
            var task =  await _taskRepo.GetByIdAsync(id);
            _taskRepo.Remove(task);
            await _taskRepo.SaveChangesAsync();
        }
    }
}
