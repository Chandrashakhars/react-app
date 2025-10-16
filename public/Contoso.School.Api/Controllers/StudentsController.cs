using Microsoft.AspNetCore.Mvc;
using Contoso.School.Api.Models;
using Contoso.School.Api.Services;
using System.ComponentModel.DataAnnotations;

namespace Contoso.School.Api.Controllers
{
    public class StudentsController : BaseController
    {
        private readonly IStudentService _studentService;
        
        public StudentsController(IStudentService studentService)
        {
            _studentService = studentService;
        }
        
        /// <summary>
        /// Get students with pagination, sorting, and filtering
        /// </summary>
        /// <param name="pageNumber">Page number (1-based, default: 1)</param>
        /// <param name="pageSize">Number of items per page (default: 10, max: 100)</param>
        /// <param name="sortColumn">Column to sort by (default: StudentId)</param>
        /// <param name="sortOrder">Sort order: asc or desc (default: asc)</param>
        /// <param name="city">Filter by exact city match</param>
        /// <param name="state">Filter by exact state match</param>
        /// <param name="email">Filter by email starting with this value</param>
        /// <param name="name">Filter by name starting with this value</param>
        /// <returns>Paginated list of students with metadata</returns>
        [HttpGet("paginated")]
        public async Task<ActionResult<ApiResponse<PaginatedStudentResult>>> GetStudentsPaginated(
            [FromQuery] [Range(1, int.MaxValue)] int pageNumber = 1,
            [FromQuery] [Range(1, 100)] int pageSize = 10,
            [FromQuery] string? sortColumn = "StudentId",
            [FromQuery] string? sortOrder = "asc",
            [FromQuery] string? city = null,
            [FromQuery] string? state = null,
            [FromQuery] string? email = null,
            [FromQuery] string? name = null)
        {
            try
            {
                // Validate sort parameters
                if (!IsValidSortColumn(sortColumn))
                {
                    return BadRequest(ApiResponse<PaginatedStudentResult>.ErrorResult(
                        $"Invalid sort column '{sortColumn}'. Valid columns are: {string.Join(", ", GetValidSortColumns())}"));
                }

                if (!string.Equals(sortOrder, "asc", StringComparison.OrdinalIgnoreCase) &&
                    !string.Equals(sortOrder, "desc", StringComparison.OrdinalIgnoreCase))
                {
                    return BadRequest(ApiResponse<PaginatedStudentResult>.ErrorResult(
                        "Sort order must be 'asc' or 'desc'"));
                }

                // Create pagination request
                var paginationRequest = new StudentPaginationRequest
                {
                    PageNumber = pageNumber,
                    PageSize = pageSize,
                    SortColumn = sortColumn ?? "StudentId",
                    SortOrder = sortOrder?.ToLowerInvariant() ?? "asc",
                    CityFilter = city?.Trim(),
                    StateFilter = state?.Trim(),
                    EmailFilter = email?.Trim(),
                    NameFilter = name?.Trim()
                };

                var result = await _studentService.GetStudentsPaginatedAsync(paginationRequest);
                
                return Ok(ApiResponse<PaginatedStudentResult>.SuccessResult(result, 
                    $"Retrieved {result.Students.Count} of {result.TotalRecords} students"));
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ApiResponse<PaginatedStudentResult>.ErrorResult(ex.Message));
            }
            catch (Exception ex)
            {
                return HandleException<PaginatedStudentResult>(ex, "An error occurred while retrieving paginated students");
            }
        }
        
        /// <summary>
        /// Get all students
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<Student>>>> GetAllStudents()
        {
            try
            {
                var students = await _studentService.GetAllStudentsAsync();
                return Ok(ApiResponse<List<Student>>.SuccessResult(students));
            }
            catch (Exception ex)
            {
                return HandleException<List<Student>>(ex, "An error occurred while retrieving students");
            }
        }
        
        /// <summary>
        /// Get student by ID
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<Student>>> GetStudent(int id)
        {
            try
            {
                var student = await _studentService.GetStudentByIdAsync(id);
                if (student == null)
                {
                    return NotFound(ApiResponse<Student>.ErrorResult("Student not found"));
                }
                
                return Ok(ApiResponse<Student>.SuccessResult(student));
            }
            catch (Exception ex)
            {
                return HandleException<Student>(ex, "An error occurred while retrieving the student");
            }
        }
        
        /// <summary>
        /// Create a new student
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<ApiResponse<object>>> CreateStudent([FromBody] StudentCreateDto studentDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return HandleValidationErrors<object>(ModelState);
                }
                
                var success = await _studentService.CreateStudentAsync(studentDto);
                if (success)
                {
                    return CreatedAtAction(nameof(GetStudent), new { id = 0 }, 
                        ApiResponse<object>.SuccessResult(null, "Student created successfully"));
                }
                
                return StatusCode(500, ApiResponse<object>.ErrorResult("Failed to create student"));
            }
            catch (Exception ex)
            {
                return HandleException<object>(ex, "An error occurred while creating the student");
            }
        }
        
        /// <summary>
        /// Update an existing student
        /// </summary>
        [HttpPut("{id}")]
        public async Task<ActionResult<ApiResponse<object>>> UpdateStudent(int id, [FromBody] StudentUpdateDto studentDto)
        {
            try
            {
                if (id != studentDto.StudentId)
                {
                    return BadRequest(ApiResponse<object>.ErrorResult("Student ID mismatch"));
                }
                
                if (!ModelState.IsValid)
                {
                    return HandleValidationErrors<object>(ModelState);
                }
                
                var success = await _studentService.UpdateStudentAsync(studentDto);
                if (success)
                {
                    return Ok(ApiResponse<object>.SuccessResult(null, "Student updated successfully"));
                }
                
                return NotFound(ApiResponse<object>.ErrorResult("Student not found or update failed"));
            }
            catch (Exception ex)
            {
                return HandleException<object>(ex, "An error occurred while updating the student");
            }
        }
        
        /// <summary>
        /// Delete a student
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<ActionResult<ApiResponse<object>>> DeleteStudent(int id)
        {
            try
            {
                var success = await _studentService.DeleteStudentAsync(id);
                if (success)
                {
                    return Ok(ApiResponse<object>.SuccessResult(null, "Student deleted successfully"));
                }
                
                return NotFound(ApiResponse<object>.ErrorResult("Student not found or delete failed"));
            }
            catch (Exception ex)
            {
                return HandleException<object>(ex, "An error occurred while deleting the student");
            }
        }

        #region Helper Methods

        /// <summary>
        /// Get valid sort columns for Student entity
        /// </summary>
        private static string[] GetValidSortColumns()
        {
            return
            [
                "StudentId", "FullName", "Email", "Phone", "ClassId", 
                "BirthDate", "Address", "CityId", "StateId", "CityName", "StateName"
            ];
        }

        /// <summary>
        /// Validate if the sort column is valid
        /// </summary>
        private static bool IsValidSortColumn(string? sortColumn)
        {
            if (string.IsNullOrWhiteSpace(sortColumn)) return true;
            return GetValidSortColumns().Contains(sortColumn, StringComparer.OrdinalIgnoreCase);
        }

        #endregion
    }
}