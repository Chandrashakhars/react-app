# To create understanding document
Generate markdown documentation for StudentList and StudentDetail page. Also mention about architecture and technology used

# To Get migration Plan
I have large ASP.NET webform application in .net framework 4.8. I want to convert it to react js as frontend and .NET web api as backend. I want to re-write the same and would like to use github copilot in Visual Studio 2022. What can be my prompt to get a plan for specific module for upgrade?

You are a software architect. Help me rewrite the Student module from an ASP.NET Web Forms application (.NET Framework 4.8) to a modern architecture using React.js for frontend and .NET 8 Web API for backend. 

The module currently includes:
- StudentList and StudentDetail Page
- Data access layer is in StudentDataAccess.cs class. I would like to continue using the data layer as it is. 

I want a detailed migration plan that includes:
1. Frontend component breakdown in React
2. Backend API endpoints and data models
3. Authentication and authorization strategy
4. Database schema considerations
5. Any reusable utilities or services
6. Suggestions for testing and CI/CD setup

Please structure the plan clearly. 

# To create empty projects
Create a new empty Project named 
Contoso.School.Api in .NET 8 for web APIs. Install required nugets for Swagger. Add newly added project to solution. Use Latest installed C# language for project.   

Based on #MigrationPlan.md, create empty unit test project for Contoso.School.Api project. Install required nugets for unit testing using nUnit. Do not write unit test cases as of now.

# To create Web API Controllers
Based on #MigrationPlan.md,  Create Web apis for Student and Location. Reference #StudentList.aspx  and #StudentDetail.aspx.  Make sure solution is compile and run successfully Do not write unit test cases as of now.

# To create unit test cases
Based on #MigrationPlan.md,  create a unit tests in new project for Students and Location controller and related classes

# To create filter/sorting/paging api method with tests
Add new Web API method in StudentController with following requirements :
- Retrieves a list of Student entities with all properties
- Supports pagination using query parameters: pageNumber and pageSize
- Supports sorting by any column using query parameters: sortColumn and sortOrder (asc/desc)
- Supports filtering:
  - Exact match on City and State
  - StartsWith match on Email and Name
Return the result as a paginated list of students.