using Task_Tracker_V3.Data.Models;

namespace Task_Tracker_V3.Services.Interfaces
{
    public interface IAuthService
    {
        Task<(bool IsValid, Account? Account, string? RoleName)> ValidateLoginAsync(string email, string password);
    }
}
