# POKEMON-DEX/POKEDEX

## Project Overview

POKEMON-DEX is a web-based application designed to serve as a digital Pokédex. It allows users to view, create, update, and delete Pokémon entries. The project is built using ASP.NET Core with Entity Framework Core for data management and SQLite as the database. The frontend is served from static HTML, CSS, and JavaScript files located in the `wwwroot` directory.

## Features
- View a list of Pokémon
- Add new Pokémon entries
- Update existing Pokémon information
- Delete Pokémon entries

## Setup Instructions

### Prerequisites
- [.NET 8.0 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0)
- [Visual Studio Code](https://code.visualstudio.com/)

### Getting Started

1. **Apply Migrations and Create the Database**
   If the database does not exist, you can create it and apply migrations with:
   ```cmd
   dotnet ef database update
   ```
   (If you do not have the EF Core tools, install them with `dotnet tool install --global dotnet-ef`)

2. **View SQL Table**
    To view the SQL table, install the SQLite extension, click the Command Palette, type SQLIte: Open Database then select the database named Pokedex.db and you will see the bottom left of your VS Code SQLITE EXPLORER and you will see the pokemon table.

3. **Run the Application**
   ```cmd
   dotnet run
   ```
   The application will start and provide a local URL (e.g., http://localhost:5238/swagger/index.html).

4. **Access the Frontend**
   Run the Program.cs and (ex: http://localhost:5238/index.html) with this you can access the pokedex website. Also if you want to see the stats of the pokemon in the pokedex just click the picture of the pokemon you selected and the stats will display.

## Project Structure
- `Controllers/` - API controllers
- `Data/` - Database context
- `DTO/` - Data transfer objects
- `Model/` - Entity models
- `Migrations/` - Entity Framework migrations
- `wwwroot/` - Static frontend files (HTML, CSS, JS, images)

## Notes
- Configuration files: `appsettings.json`, `appsettings.Development.json`
- Database file: `Pokedex.db`


## License
This project is for educational purposes.


## Screenshots API Endpoint
![alt text](<API GET.jpg>)

![alt text](<API GET2.jpg>)

![alt text](<API GET3.jpg>)


## Screenshot of UI
![alt text](UI.jpg)

## Swagger API Documentation

This project uses [Swagger](https://swagger.io/) for interactive API documentation and testing.

- After running the application (`dotnet run`), navigate to:
  
  [http://localhost:5238/swagger/index.html](http://localhost:5238/swagger/index.html)
  

- The Swagger UI allows you to:
  - Explore all available API endpoints
  - View request/response schemas
  - Execute API calls directly from the browser for testing

