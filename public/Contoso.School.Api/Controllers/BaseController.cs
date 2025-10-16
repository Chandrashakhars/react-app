using Contoso.School.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace Contoso.School.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public abstract class BaseController : ControllerBase
{
    public ActionResult<ApiResponse<T>> HandleException<T>(Exception ex, string message)
    {
        return StatusCode(500, ApiResponse<T>.ErrorResult(message, new List<string> { ex.Message }));
    }

    public ActionResult<ApiResponse<T>> HandleValidationErrors<T>(Microsoft.AspNetCore.Mvc.ModelBinding.ModelStateDictionary modelState)
    {
        var errors = modelState.Values
            .SelectMany(v => v.Errors)
            .Select(e => e.ErrorMessage)
            .ToList();
        return BadRequest(ApiResponse<T>.ErrorResult("Validation failed", errors));
    }
}