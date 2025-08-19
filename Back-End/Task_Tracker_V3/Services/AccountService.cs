using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using TaskSys = System.Threading.Tasks.Task;

namespace Task_Tracker_V3.Services
{
    public class AccountService
    {
        private readonly IAccountRepository _accountRepo;
    
        public AccountService(IAccountRepository accountRepo) // lowercase parameter
        {
            _accountRepo = accountRepo;
        }
    
        public async Task<Account?> GetByIdAsync(long id)
        {
            return await _accountRepo.GetByIdAsync(id);
        }
    
        public async Task<IEnumerable<Account>> GetAllAsync()
        {
            return await _accountRepo.GetAllAsync();
        }
    
        public async Task<Account?> GetByEmailAsync(string email)
        {
            return await _accountRepo.GetByEmailAsync(email);
        }
    
        public async TaskSys CreateAsync(Account account)
        {
            _accountRepo.Add(account);
            await _accountRepo.SaveChangesAsync();
        }
    
        public async TaskSys UpdateAsync(Account account)
        {
            _accountRepo.Update(account);
            await _accountRepo.SaveChangesAsync();
        }
    
        public async TaskSys DeleteAsync(long id)
        {
            await _accountRepo.RemoveAsync(id);
            await _accountRepo.SaveChangesAsync();
        }
    }

}
