using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;

namespace Task_Tracker_V3.Data.Repositories
{
    public class RoleRepository : IRoleRepository
    {
        private readonly AppDbContext _context;

        public RoleRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Role?> GetByIdAsync(long id)
        {
            return await _context.Roles.FindAsync(id);
        }
    }
}
