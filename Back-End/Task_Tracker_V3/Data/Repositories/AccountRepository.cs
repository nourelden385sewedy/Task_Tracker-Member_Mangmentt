using Microsoft.EntityFrameworkCore;
using System.Xml.Linq;
using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Data.Repositories
{
    public class AccountRepository : IAccountRepository
    {
        private readonly AppDbContext _context;

        public AccountRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Account?> GetByIdAsync(long id)
        {
            return await _context.Accounts.FindAsync(id);
        }

        public async Task<IEnumerable<Account>> GetAllAsync()
        {
            return await _context.Accounts.ToListAsync();
        }

        public async Task<Account?> GetByEmailAsync(string email)
        {
            return await _context.Accounts.FirstOrDefaultAsync(a => a.Email == email);
        }

        public void Add(Account account)
        {
            _context.Accounts.Add(account);
        }

        public void Update(Account account)
        {
            _context.Accounts.Update(account);
        }

        public async TaskSys RemoveAsync(long id)
        {
            var account = await _context.Accounts.FindAsync(id);
            _context.Accounts.Remove(account);
        }

        public async TaskSys SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
