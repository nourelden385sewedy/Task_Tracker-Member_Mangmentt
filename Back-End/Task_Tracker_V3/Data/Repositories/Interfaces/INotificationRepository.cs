using Task_Tracker_V3.Data.Models;
using System.Threading.Tasks;
using TaskItem = Task_Tracker_V3.Data.Models.Task;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Data.Repositories.Interfaces
{
    public interface INotificationRepository
    {
        Task<Notification?> GetByIdAsync(long id);
        Task<IEnumerable<Notification>> GetByAccountIdAsync(long accountId);
        void Add(Notification notification);
        void Update(Notification notification);
        void Remove(Notification notification);
        TaskSys SaveChangesAsync();
    }
}
