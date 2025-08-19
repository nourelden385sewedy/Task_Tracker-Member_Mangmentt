using Microsoft.EntityFrameworkCore;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;

namespace Task_Tracker_V3.Data.Repositories
{
    public class LoginRepository : ILoginRepository
    {
        private readonly AppDbContext _context;

        public LoginRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Login?> GetByEmailAsync(string email)
        {
            return await _context.Logins.FirstOrDefaultAsync(l => l.Email == email);
        }
    }
}
