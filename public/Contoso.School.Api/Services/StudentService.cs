using System.Data;
using Microsoft.Data.SqlClient;
using Contoso.School.Api.Models;
using Contoso.School.Api.Services;

namespace Contoso.School.Api.Services
{
    public class StudentService : IStudentService
    {
        private readonly string _connectionString;
        
        public StudentService(IConfiguration configuration)
        {
            ArgumentNullException.ThrowIfNull(configuration);
            
            _connectionString = configuration.GetConnectionString("DefaultConnection");
            
            if (string.IsNullOrWhiteSpace(_connectionString))
            {
                throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");
            }
        }
        
        public async Task<List<Student>> GetAllStudentsAsync()
        {
            var students = new List<Student>();
            
            using var connection = new SqlConnection(_connectionString);
            using var command = new SqlCommand("GetAllStudents", connection)
            {
                CommandType = CommandType.StoredProcedure
            };
            
            await connection.OpenAsync();
            using var reader = await command.ExecuteReaderAsync();
            
            while (await reader.ReadAsync())
            {
                students.Add(new Student
                {
                    StudentId = reader.GetInt32("StudentId"),
                    FullName = reader.GetString("FullName"),
                    Email = reader.GetString("Email"),
                    Phone = reader.GetString("Phone"),
                    ClassId = reader.GetInt32("ClassId"),
                    BirthDate = reader.GetDateTime("BirthDate"),
                    Address = reader.GetString("Address"),
                    CityId = reader.GetInt32("CityId"),
                    StateId = reader.GetInt32("StateId"),
                    CityName = reader.IsDBNull("CityName") ? null : reader.GetString("CityName"),
                    StateName = reader.IsDBNull("StateName") ? null : reader.GetString("StateName")
                });
            }
            
            return students;
        }
        
        public async Task<Student?> GetStudentByIdAsync(int studentId)
        {
            using var connection = new SqlConnection(_connectionString);
            using var command = new SqlCommand("SELECT * FROM Student WHERE StudentId = @StudentId", connection);
            
            command.Parameters.AddWithValue("@StudentId", studentId);
            
            await connection.OpenAsync();
            using var reader = await command.ExecuteReaderAsync();
            
            if (await reader.ReadAsync())
            {
                return new Student
                {
                    StudentId = reader.GetInt32("StudentId"),
                    FullName = reader.GetString("FullName"),
                    Email = reader.GetString("Email"),
                    Phone = reader.GetString("Phone"),
                    ClassId = reader.GetInt32("ClassId"),
                    BirthDate = reader.GetDateTime("BirthDate"),
                    Address = reader.GetString("Address"),
                    CityId = reader.GetInt32("CityId"),
                    StateId = reader.GetInt32("StateId")
                };
            }
            
            return null;
        }
        
        public async Task<bool> CreateStudentAsync(StudentCreateDto student)
        {
            try
            {
                using var connection = new SqlConnection(_connectionString);
                using var command = new SqlCommand("InsertStudent", connection)
                {
                    CommandType = CommandType.StoredProcedure
                };
                
                command.Parameters.AddWithValue("@FullName", student.FullName);
                command.Parameters.AddWithValue("@Email", student.Email);
                command.Parameters.AddWithValue("@Phone", student.Phone);
                command.Parameters.AddWithValue("@ClassId", student.ClassId);
                command.Parameters.AddWithValue("@BirthDate", student.BirthDate);
                command.Parameters.AddWithValue("@Address", student.Address);
                command.Parameters.AddWithValue("@CityId", student.CityId);
                command.Parameters.AddWithValue("@StateId", student.StateId);
                
                await connection.OpenAsync();
                await command.ExecuteNonQueryAsync();
                
                return true;
            }
            catch
            {
                return false;
            }
        }
        
        public async Task<bool> UpdateStudentAsync(StudentUpdateDto student)
        {
            try
            {
                using var connection = new SqlConnection(_connectionString);
                using var command = new SqlCommand("UpdateStudent", connection)
                {
                    CommandType = CommandType.StoredProcedure
                };
                
                command.Parameters.AddWithValue("@StudentId", student.StudentId);
                command.Parameters.AddWithValue("@FullName", student.FullName);
                command.Parameters.AddWithValue("@Email", student.Email);
                command.Parameters.AddWithValue("@Phone", student.Phone);
                command.Parameters.AddWithValue("@ClassId", student.ClassId);
                command.Parameters.AddWithValue("@BirthDate", student.BirthDate);
                command.Parameters.AddWithValue("@Address", student.Address);
                command.Parameters.AddWithValue("@CityId", student.CityId);
                command.Parameters.AddWithValue("@StateId", student.StateId);
                
                await connection.OpenAsync();
                var rowsAffected = await command.ExecuteNonQueryAsync();
                
                return rowsAffected > 0;
            }
            catch
            {
                return false;
            }
        }
        
        public async Task<bool> DeleteStudentAsync(int studentId)
        {
            try
            {
                using var connection = new SqlConnection(_connectionString);
                using var command = new SqlCommand("DeleteStudent", connection)
                {
                    CommandType = CommandType.StoredProcedure
                };
                
                command.Parameters.AddWithValue("@StudentId", studentId);
                
                await connection.OpenAsync();
                var rowsAffected = await command.ExecuteNonQueryAsync();
                
                return rowsAffected > 0;
            }
            catch
            {
                return false;
            }
        }
        
        /// <summary>
        /// Get students with pagination, sorting, and filtering
        /// </summary>
        public async Task<PaginatedStudentResult> GetStudentsPaginatedAsync(StudentPaginationRequest request)
        {
            var result = new PaginatedStudentResult
            {
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Sort = new SortInfo
                {
                    Column = request.SortColumn,
                    Order = request.SortOrder
                },
                Filters = new FilterInfo
                {
                    City = request.CityFilter,
                    State = request.StateFilter,
                    Email = request.EmailFilter,
                    Name = request.NameFilter
                }
            };

            try
            {
                using var connection = new SqlConnection(_connectionString);

                // Build WHERE clause with filters
                var whereConditions = new List<string>();
                var parameters = new List<SqlParameter>();

                // Exact match filters for City and State
                if (!string.IsNullOrWhiteSpace(request.CityFilter))
                {
                    whereConditions.Add("c.CityName = @CityFilter");
                    parameters.Add(new SqlParameter("@CityFilter", request.CityFilter));
                }

                if (!string.IsNullOrWhiteSpace(request.StateFilter))
                {
                    whereConditions.Add("st.StateName = @StateFilter");
                    parameters.Add(new SqlParameter("@StateFilter", request.StateFilter));
                }

                // StartsWith filters for Email and Name
                if (!string.IsNullOrWhiteSpace(request.EmailFilter))
                {
                    whereConditions.Add("s.Email LIKE @EmailFilter");
                    parameters.Add(new SqlParameter("@EmailFilter", $"{request.EmailFilter}%"));
                }

                if (!string.IsNullOrWhiteSpace(request.NameFilter))
                {
                    whereConditions.Add("s.FullName LIKE @NameFilter");
                    parameters.Add(new SqlParameter("@NameFilter", $"{request.NameFilter}%"));
                }

                var whereClause = whereConditions.Count > 0 ? "WHERE " + string.Join(" AND ", whereConditions) : "";

                // Build ORDER BY clause
                var sortColumn = GetSortColumnMapping(request.SortColumn);
                var sortDirection = request.SortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase) ? "DESC" : "ASC";
                var orderByClause = $"ORDER BY {sortColumn} {sortDirection}";

                // Get total count for pagination
                var countQuery = $@"
                    SELECT COUNT(*) 
                    FROM Student s
                    LEFT JOIN City c ON s.CityId = c.CityId
                    LEFT JOIN State st ON s.StateId = st.StateId
                    {whereClause}";

                using var countCommand = new SqlCommand(countQuery, connection);
                countCommand.Parameters.AddRange(parameters.ToArray());

                await connection.OpenAsync();
                result.TotalRecords = (int)await countCommand.ExecuteScalarAsync();
                result.TotalPages = (int)Math.Ceiling((double)result.TotalRecords / request.PageSize);

                // Get paginated data
                var offset = (request.PageNumber - 1) * request.PageSize;
                var dataQuery = $@"
                    SELECT s.StudentId, s.FullName, s.Email, s.Phone, s.ClassId, s.BirthDate, 
                           s.Address, s.CityId, s.StateId, c.CityName, st.StateName
                    FROM Student s
                    LEFT JOIN City c ON s.CityId = c.CityId
                    LEFT JOIN State st ON s.StateId = st.StateId
                    {whereClause}
                    {orderByClause}
                    OFFSET @Offset ROWS
                    FETCH NEXT @PageSize ROWS ONLY";

                using var dataCommand = new SqlCommand(dataQuery, connection);
                dataCommand.Parameters.AddRange(parameters.Select(p => new SqlParameter(p.ParameterName, p.Value)).ToArray());
                dataCommand.Parameters.Add(new SqlParameter("@Offset", offset));
                dataCommand.Parameters.Add(new SqlParameter("@PageSize", request.PageSize));

                using var reader = await dataCommand.ExecuteReaderAsync();

                while (await reader.ReadAsync())
                {
                    result.Students.Add(new Student
                    {
                        StudentId = reader.GetInt32("StudentId"),
                        FullName = reader.GetString("FullName"),
                        Email = reader.GetString("Email"),
                        Phone = reader.GetString("Phone"),
                        ClassId = reader.GetInt32("ClassId"),
                        BirthDate = reader.GetDateTime("BirthDate"),
                        Address = reader.GetString("Address"),
                        CityId = reader.GetInt32("CityId"),
                        StateId = reader.GetInt32("StateId"),
                        CityName = reader.IsDBNull("CityName") ? null : reader.GetString("CityName"),
                        StateName = reader.IsDBNull("StateName") ? null : reader.GetString("StateName")
                    });
                }

                return result;
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException($"Error retrieving paginated students: {ex.Message}", ex);
            }
        }

        /// <summary>
        /// Map API sort column names to SQL column names with table aliases
        /// </summary>
        private static string GetSortColumnMapping(string sortColumn)
        {
            return sortColumn switch
            {
                "StudentId" => "s.StudentId",
                "FullName" => "s.FullName",
                "Email" => "s.Email", 
                "Phone" => "s.Phone",
                "ClassId" => "s.ClassId",
                "BirthDate" => "s.BirthDate",
                "Address" => "s.Address",
                "CityId" => "s.CityId",
                "StateId" => "s.StateId",
                "CityName" => "c.CityName",
                "StateName" => "st.StateName",
                _ => "s.StudentId" // Default fallback
            };
        }
    }
}