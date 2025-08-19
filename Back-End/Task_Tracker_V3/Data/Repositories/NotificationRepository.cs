using Microsoft.EntityFrameworkCore;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using TaskItem = Task_Tracker_V3.Data.Models.Task;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Data.Repositories
{
    public class NotificationRepository : INotificationRepository
    {
        private readonly AppDbContext _context;

        public NotificationRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Notification?> GetByIdAsync(long id)
        {
            return await _context.Notifications.FindAsync(id);
        }

        public async Task<IEnumerable<Notification>> GetByAccountIdAsync(long accountId)
        {
            return await _context.Notifications
                .Where(n => n.AccountId == accountId)
                .ToListAsync();
        }

        public void Add(Notification notification)
        {
            _context.Notifications.Add(notification);
        }

        public void Update(Notification notification)
        {
            _context.Notifications.Update(notification);
        }

        public void Remove(Notification notification)
        {
            _context.Notifications.Remove(notification);
        }

        public async TaskSys SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
