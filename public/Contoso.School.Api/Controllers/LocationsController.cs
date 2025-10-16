using Microsoft.AspNetCore.Mvc;
using Contoso.School.Api.Models;
using Contoso.School.Api.Services;

namespace Contoso.School.Api.Controllers
{
    public class LocationsController : BaseController
    {
        private readonly ILocationService _locationService;
        
        public LocationsController(ILocationService locationService)
        {
            _locationService = locationService;
        }
        
        /// <summary>
        /// Get all states
        /// </summary>
        [HttpGet("states")]
        public async Task<ActionResult<ApiResponse<List<State>>>> GetStates()
        {
            try
            {
                var states = await _locationService.GetStatesAsync();
                return Ok(ApiResponse<List<State>>.SuccessResult(states));
            }
            catch (Exception ex)
            {
                return HandleException<List<State>>(ex, "An error occurred while retrieving states");
            }
        }
        
        /// <summary>
        /// Get cities by state ID
        /// </summary>
        [HttpGet("cities")]
        public async Task<ActionResult<ApiResponse<List<City>>>> GetCities([FromQuery] int stateId = 0)
        {
            try
            {
                var cities = await _locationService.GetCitiesAsync(stateId);
                return Ok(ApiResponse<List<City>>.SuccessResult(cities));
            }
            catch (Exception ex)
            {
                return HandleException<List<City>>(ex, "An error occurred while retrieving cities");
            }
        }
        
        /// <summary>
        /// Get cities for a specific state
        /// </summary>
        [HttpGet("states/{stateId}/cities")]
        public async Task<ActionResult<ApiResponse<List<City>>>> GetCitiesByState(int stateId)
        {
            try
            {
                var cities = await _locationService.GetCitiesAsync(stateId);
                return Ok(ApiResponse<List<City>>.SuccessResult(cities));
            }
            catch (Exception ex)
            {
                return HandleException<List<City>>(ex, "An error occurred while retrieving cities");
            }
        }
    }
}