using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Identity.Client;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using Task_Tracker_V3.Enums;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Services
{
    public class NotificationService
    {
        private readonly INotificationRepository _notificationRepo;

        public NotificationService(INotificationRepository notificationRepo)
        {
            _notificationRepo = notificationRepo;
        }

        public async Task<Notification?> GetByIdAsync(long id)
        {
            return await _notificationRepo.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Notification>> GetByAccountIdAsync(long accountId)
        {
            return await _notificationRepo.GetByAccountIdAsync(accountId);
        }

        public async TaskSys CreateNotificationAsync(Notification not)
        {
          /*var notification = new Notification
            {
                AccountId = accountId,
                Title = title,
                Message = message,
                ReadStatusId = readStatusId
            };*/
            var notification = new Notification()
            {
                AccountId = not.AccountId,
                Title = not.Title,
                Message = not.Message,
                ReadStatusId = not.ReadStatusId,
            };

            _notificationRepo.Add(notification);
            await _notificationRepo.SaveChangesAsync();
        }

        public async TaskSys CreateNotificationAsync(long Accountid)
        {
            /*var notification = new Notification
              {
                  AccountId = accountId,
                  Title = title,
                  Message = message,
                  ReadStatusId = readStatusId
              };*/
            var notification = new Notification()
            {
                AccountId = Accountid,
                Title = "New Notification Title",
                Message = "New Notification Message",
                ReadStatusId = (long)StatusEnum.UnRead,
            };

            _notificationRepo.Add(notification);
            await _notificationRepo.SaveChangesAsync();
        }

        public async TaskSys MarkAsReadAsync(long notificationId) // Run
        {
            var notif = await _notificationRepo.GetByIdAsync(notificationId);
            if (notif != null)
            {
                notif.ReadStatusId = (long)StatusEnum.UnRead;
                _notificationRepo.Update(notif);
                await _notificationRepo.SaveChangesAsync();
            }
        }

        public async TaskSys DeleteAsync(long id)
        {
            var notification = await _notificationRepo.GetByIdAsync(id);
            _notificationRepo.Remove(notification);
            await _notificationRepo.SaveChangesAsync();
        }
    }
}
