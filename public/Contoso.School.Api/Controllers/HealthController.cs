using Microsoft.AspNetCore.Mvc;

namespace Contoso.School.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : BaseController
{
    /// <summary>
    /// Health check endpoint
    /// </summary>
    /// <returns>API status</returns>
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new { 
            Status = "Healthy", 
            Timestamp = DateTime.UtcNow,
            Application = "Contoso.School.Api"
        });
    }
}