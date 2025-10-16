using System.ComponentModel.DataAnnotations;

namespace Contoso.School.Api.Models
{
    /// <summary>
    /// Request model for paginated student queries
    /// </summary>
    public class StudentPaginationRequest
    {
        /// <summary>
        /// Page number (1-based)
        /// </summary>
        [Range(1, int.MaxValue, ErrorMessage = "Page number must be at least 1")]
        public int PageNumber { get; set; } = 1;

        /// <summary>
        /// Number of items per page
        /// </summary>
        [Range(1, 100, ErrorMessage = "Page size must be between 1 and 100")]
        public int PageSize { get; set; } = 10;

        /// <summary>
        /// Column to sort by
        /// </summary>
        public string SortColumn { get; set; } = "StudentId";

        /// <summary>
        /// Sort order (asc/desc)
        /// </summary>
        public string SortOrder { get; set; } = "asc";

        /// <summary>
        /// Filter by exact city match
        /// </summary>
        public string? CityFilter { get; set; }

        /// <summary>
        /// Filter by exact state match
        /// </summary>
        public string? StateFilter { get; set; }

        /// <summary>
        /// Filter by email starting with this value
        /// </summary>
        public string? EmailFilter { get; set; }

        /// <summary>
        /// Filter by name starting with this value
        /// </summary>
        public string? NameFilter { get; set; }
    }

    /// <summary>
    /// Paginated result for student queries
    /// </summary>
    public class PaginatedStudentResult
    {
        /// <summary>
        /// List of students for the current page
        /// </summary>
        public List<Student> Students { get; set; } = new List<Student>();

        /// <summary>
        /// Current page number (1-based)
        /// </summary>
        public int PageNumber { get; set; }

        /// <summary>
        /// Number of items per page
        /// </summary>
        public int PageSize { get; set; }

        /// <summary>
        /// Total number of records across all pages
        /// </summary>
        public int TotalRecords { get; set; }

        /// <summary>
        /// Total number of pages
        /// </summary>
        public int TotalPages { get; set; }

        /// <summary>
        /// Applied sorting information
        /// </summary>
        public SortInfo Sort { get; set; } = new SortInfo();

        /// <summary>
        /// Applied filters information
        /// </summary>
        public FilterInfo Filters { get; set; } = new FilterInfo();
    }

    /// <summary>
    /// Sorting information
    /// </summary>
    public class SortInfo
    {
        /// <summary>
        /// Column being sorted by
        /// </summary>
        public string Column { get; set; } = "StudentId";

        /// <summary>
        /// Sort order (asc/desc)
        /// </summary>
        public string Order { get; set; } = "asc";
    }

    /// <summary>
    /// Filter information
    /// </summary>
    public class FilterInfo
    {
        /// <summary>
        /// Applied city filter
        /// </summary>
        public string? City { get; set; }

        /// <summary>
        /// Applied state filter
        /// </summary>
        public string? State { get; set; }

        /// <summary>
        /// Applied email filter
        /// </summary>
        public string? Email { get; set; }

        /// <summary>
        /// Applied name filter
        /// </summary>
        public string? Name { get; set; }

        /// <summary>
        /// Whether any filters are currently active
        /// </summary>
        public bool HasActiveFilters => 
            !string.IsNullOrWhiteSpace(City) ||
            !string.IsNullOrWhiteSpace(State) ||
            !string.IsNullOrWhiteSpace(Email) ||
            !string.IsNullOrWhiteSpace(Name);
    }
}