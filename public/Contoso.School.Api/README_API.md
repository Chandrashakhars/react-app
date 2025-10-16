# Contoso School API

A .NET 8 Web API for managing student data and locations, migrated from an ASP.NET Web Forms application.

## Features

- **Student Management**: Create, read, update, and delete student records
- **Location Management**: Retrieve states and cities with cascading dropdown support
- **Data Validation**: Comprehensive validation for student data
- **RESTful API**: Well-structured REST endpoints
- **Swagger Documentation**: Interactive API documentation
- **Error Handling**: Consistent error responses with detailed messages

## Prerequisites

- .NET 8 SDK
- SQL Server (configured with the existing ProductsDB database)
- Visual Studio 2022 or VS Code

## Getting Started

### 1. Clone the Repository

```bash
git clone [repository-url]
cd SampleWebApp/Contoso.School.Api
```

### 2. Configure Database Connection

Update the connection string in `appsettings.json` and `appsettings.Development.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=YourServer;Initial Catalog=ProductsDB;User ID=sa;Password=YourPassword;TrustServerCertificate=true;"
  }
}
```

### 3. Build and Run

```bash
dotnet build
dotnet run
```

The API will be available at:
- HTTPS: `https://localhost:7214`
- HTTP: `http://localhost:5214`
- Swagger UI: `https://localhost:7214` (in development mode)

## API Endpoints

### Students

- **GET** `/api/students` - Get all students
- **GET** `/api/students/{id}` - Get student by ID
- **POST** `/api/students` - Create a new student
- **PUT** `/api/students/{id}` - Update an existing student
- **DELETE** `/api/students/{id}` - Delete a student

### Locations

- **GET** `/api/locations/states` - Get all states
- **GET** `/api/locations/cities` - Get all cities
- **GET** `/api/locations/cities?stateId={id}` - Get cities by state ID
- **GET** `/api/locations/states/{stateId}/cities` - Get cities for a specific state

## Data Models

### Student

```json
{
  "studentId": 1,
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phone": "1234567890",
  "classId": 10,
  "birthDate": "2005-05-15T00:00:00",
  "address": "123 Main Street",
  "cityId": 1,
  "stateId": 1,
  "cityName": "Mumbai",
  "stateName": "Maharashtra"
}
```

### State

```json
{
  "stateId": 1,
  "stateName": "Maharashtra"
}
```

### City

```json
{
  "cityId": 1,
  "cityName": "Mumbai",
  "stateId": 1
}
```

## Validation Rules

### Student Validation

- **Full Name**: Required, max 100 characters
- **Email**: Required, valid email format, max 100 characters
- **Phone**: Required, exactly 10 digits
- **Class ID**: Required, integer between 1 and 12
- **Birth Date**: Required, must be after January 1, 2000
- **Address**: Required, max 200 characters
- **City ID**: Required, valid city ID
- **State ID**: Required, valid state ID

## API Response Format

All API responses follow a consistent format:

### Success Response

```json
{
  "success": true,
  "message": "Success",
  "data": { ... },
  "errors": null
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error message",
  "data": null,
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

## Database Schema

The API uses the existing database schema with the following tables:

- **Student**: Main student data
- **State**: State master data
- **City**: City master data with state relationships

### Required Stored Procedures

- `GetAllStudents`: Returns all students with state/city names
- `InsertStudent`: Creates a new student record
- `UpdateStudent`: Updates an existing student record
- `DeleteStudent`: Deletes a student record

## Development

### Project Structure

```
Contoso.School.Api/
??? Attributes/           # Custom validation attributes
??? Controllers/          # API controllers
??? Models/              # Data models and DTOs
??? Services/            # Business logic services
??? Program.cs           # Application entry point
??? appsettings.json     # Configuration
```

### Technologies Used

- **.NET 8**: Latest .NET framework
- **ASP.NET Core Web API**: Web API framework
- **Microsoft.Data.SqlClient**: SQL Server data access
- **Swashbuckle.AspNetCore**: Swagger/OpenAPI documentation
- **System.ComponentModel.Annotations**: Data validation

### Testing

Use the included `Contoso.School.Api.http` file to test API endpoints with various scenarios including validation testing.

## Migration Notes

This API maintains compatibility with the existing ASP.NET Web Forms application by:

- Using the same database schema and stored procedures
- Implementing identical validation rules
- Supporting the same business logic for student management
- Providing the same state-city cascading functionality

## CORS Configuration

The API is configured with a permissive CORS policy for development. For production, configure appropriate CORS settings based on your frontend domain requirements.

## Future Enhancements

- Add JWT authentication and authorization
- Implement pagination for student lists
- Add filtering and sorting capabilities
- Add audit logging
- Implement unit and integration tests
- Add rate limiting and security headers