namespace Contoso.School.Api.Models
{
    public class State
    {
        public int StateId { get; set; }
        public string StateName { get; set; } = string.Empty;
    }
    
    public class City
    {
        public int CityId { get; set; }
        public string CityName { get; set; } = string.Empty;
        public int StateId { get; set; }
    }
}