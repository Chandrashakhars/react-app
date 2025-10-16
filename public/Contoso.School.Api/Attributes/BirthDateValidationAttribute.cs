using System.ComponentModel.DataAnnotations;

namespace Contoso.School.Api.Attributes
{
    public class BirthDateValidationAttribute : ValidationAttribute
    {
        public override bool IsValid(object? value)
        {
            // Null values should be considered valid - let Required attribute handle nulls
            if (value == null)
            {
                return true;
            }
            
            if (value is DateTime birthDate)
            {
                return birthDate > new DateTime(2000, 1, 1);
            }
            
            return false;
        }
        
        public override string FormatErrorMessage(string name)
        {
            return "Birth date should be after 01-01-2000";
        }
    }
}