using Task_Tracker_V3.Data.Models;

namespace Task_Tracker_V3.Data.Repositories.Interfaces
{
    public interface ILoginRepository
    {
        Task<Login?> GetByEmailAsync(string email);
    }
}
