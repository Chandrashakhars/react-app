using System.ComponentModel.DataAnnotations;
using Contoso.School.Api.Attributes;

namespace Contoso.School.Api.Models
{
    public class Student
    {
        public int StudentId { get; set; }
        
        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        [StringLength(10)]
        [RegularExpression(@"^\d{10}$", ErrorMessage = "Phone number should be exactly 10 digits")]
        public string Phone { get; set; } = string.Empty;
        
        [Required]
        [Range(1, 12, ErrorMessage = "Class should be between 1 and 12")]
        public int ClassId { get; set; }
        
        [Required]
        [BirthDateValidation]
        public DateTime BirthDate { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Address { get; set; } = string.Empty;
        
        [Required]
        public int CityId { get; set; }
        
        [Required]
        public int StateId { get; set; }
        
        // Navigation properties for display
        public string? CityName { get; set; }
        public string? StateName { get; set; }
    }
    
    public class StudentCreateDto
    {
        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        [StringLength(10)]
        [RegularExpression(@"^\d{10}$", ErrorMessage = "Phone number should be exactly 10 digits")]
        public string Phone { get; set; } = string.Empty;
        
        [Required]
        [Range(1, 12, ErrorMessage = "Class should be between 1 and 12")]
        public int ClassId { get; set; }
        
        [Required]
        [BirthDateValidation]
        public DateTime BirthDate { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Address { get; set; } = string.Empty;
        
        [Required]
        public int CityId { get; set; }
        
        [Required]
        public int StateId { get; set; }
    }
    
    public class StudentUpdateDto : StudentCreateDto
    {
        [Required]
        public int StudentId { get; set; }
    }
}