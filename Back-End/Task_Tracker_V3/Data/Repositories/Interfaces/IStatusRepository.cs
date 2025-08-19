using Task_Tracker_V3.Data.Models;

namespace Task_Tracker_V3.Data.Repositories.Interfaces
{
    public interface IStatusRepository
    {
        Task<IEnumerable<Status>> GetAllAsync();
        Task<Status?> GetByIdAsync(long id);
    }
}
