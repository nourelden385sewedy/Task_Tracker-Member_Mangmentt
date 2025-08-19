using Task_Tracker_V3.Data.Models;
using System.Threading.Tasks;
using TaskItem = Task_Tracker_V3.Data.Models.Task;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Data.Repositories.Interfaces
{
    public interface IAccountRepository
    {
        Task<Account?> GetByIdAsync(long id);
        Task<IEnumerable<Account>> GetAllAsync();
        Task<Account?> GetByEmailAsync(string email);
        void Add(Account account);
        void Update(Account account);
        TaskSys RemoveAsync(long id);
        TaskSys SaveChangesAsync();
    }
}
