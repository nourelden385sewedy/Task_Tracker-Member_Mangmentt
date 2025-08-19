using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;

namespace Task_Tracker_V3.Services
{
    public class StatusService
    {
        private readonly IStatusRepository _statusRepo;

        public StatusService(IStatusRepository statusRepo)
        {
            _statusRepo = statusRepo;
        }

        public async Task<IEnumerable<Status>> GetAllAsync()
        {
            return await _statusRepo.GetAllAsync();
        }

        public async Task<Status?> GetByIdAsync(long id)
        {
            return await _statusRepo.GetByIdAsync(id);
        }
    }
}
