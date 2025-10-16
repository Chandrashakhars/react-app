using Contoso.School.Api.Models;

namespace Contoso.School.Api.Services
{
    public interface IStudentService
    {
        Task<List<Student>> GetAllStudentsAsync();
        Task<Student?> GetStudentByIdAsync(int studentId);
        Task<bool> CreateStudentAsync(StudentCreateDto student);
        Task<bool> UpdateStudentAsync(StudentUpdateDto student);
        Task<bool> DeleteStudentAsync(int studentId);
        
        /// <summary>
        /// Get students with pagination, sorting, and filtering
        /// </summary>
        /// <param name="request">Pagination request with filters and sorting</param>
        /// <returns>Paginated result with students and metadata</returns>
        Task<PaginatedStudentResult> GetStudentsPaginatedAsync(StudentPaginationRequest request);
    }
}