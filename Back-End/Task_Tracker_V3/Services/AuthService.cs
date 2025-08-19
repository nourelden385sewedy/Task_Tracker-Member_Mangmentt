using Task_Tracker_V3.Data.Models;
using Task_Tracker_V3.Data.Repositories.Interfaces;
using Task_Tracker_V3.Services.Interfaces;

namespace Task_Tracker_V3.Services
{
    public class AuthService : IAuthService
    {
        private readonly ILoginRepository _loginRepo;
        private readonly IAccountRepository _accountRepo;
        private readonly IRoleRepository _roleRepo;

        public AuthService(ILoginRepository loginRepo, IAccountRepository accountRepo, IRoleRepository roleRepo)
        {
            _loginRepo = loginRepo;
            _accountRepo = accountRepo;
            _roleRepo = roleRepo;
        }

        public async Task<(bool IsValid, Account? Account, string? RoleName)> ValidateLoginAsync(string email, string password)
        {
            var loginRecord = await _loginRepo.GetByEmailAsync(email);

            if (loginRecord == null || loginRecord.PasswordHash != password)
                return (false, null, null); // later we hash+verify here

            var account = await _accountRepo.GetByIdAsync(loginRecord.AccountId);
            if (account == null) return (false, null, null);

            var role = await _roleRepo.GetByIdAsync(account.RoleId);

            return (true, account, role?.RoleName);
        }
    }
}
