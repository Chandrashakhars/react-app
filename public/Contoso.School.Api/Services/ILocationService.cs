using Contoso.School.Api.Models;

namespace Contoso.School.Api.Services
{
    public interface ILocationService
    {
        Task<List<State>> GetStatesAsync();
        Task<List<City>> GetCitiesAsync(int stateId = 0);
    }
}