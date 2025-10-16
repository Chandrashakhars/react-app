using Microsoft.Data.SqlClient;
using Contoso.School.Api.Models;
using Contoso.School.Api.Services;

namespace Contoso.School.Api.Services
{
    public class LocationService : ILocationService
    {
        private readonly string _connectionString;
        
        public LocationService(IConfiguration configuration)
        {
            ArgumentNullException.ThrowIfNull(configuration);
            
            _connectionString = configuration.GetConnectionString("DefaultConnection");
            
            if (string.IsNullOrWhiteSpace(_connectionString))
            {
                throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");
            }
        }
        
        public async Task<List<State>> GetStatesAsync()
        {
            var states = new List<State>();
            
            using var connection = new SqlConnection(_connectionString);
            using var command = new SqlCommand("SELECT StateId, StateName FROM State ORDER BY StateName", connection);
            
            await connection.OpenAsync();
            using var reader = await command.ExecuteReaderAsync();
            
            while (await reader.ReadAsync())
            {
                states.Add(new State
                {
                    StateId = reader.GetInt32(0), // StateId column
                    StateName = reader.GetString(1) // StateName column
                });
            }
            
            return states;
        }
        
        public async Task<List<City>> GetCitiesAsync(int stateId = 0)
        {
            var cities = new List<City>();
            
            using var connection = new SqlConnection(_connectionString);
            using var command = new SqlCommand(
                "SELECT CityId, CityName, StateId FROM City WHERE (@StateId = 0 OR StateId = @StateId) ORDER BY CityName", 
                connection);
            
            command.Parameters.AddWithValue("@StateId", stateId);
            
            await connection.OpenAsync();
            using var reader = await command.ExecuteReaderAsync();
            
            while (await reader.ReadAsync())
            {
                cities.Add(new City
                {
                    CityId = reader.GetInt32(0), // CityId column
                    CityName = reader.GetString(1), // CityName column
                    StateId = reader.GetInt32(2) // StateId column
                });
            }
            
            return cities;
        }
    }
}