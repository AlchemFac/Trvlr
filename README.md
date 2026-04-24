Architecture

This project uses two different frontend approaches: a server-rendered application using Express and Handlebars, and a client-side single-page application (SPA) built with Angular.

The Express application handles the customer-facing portion of the site. It renders HTML on the server using Handlebars templates and sends fully built pages to the browser. This approach is simple and effective for displaying content, but it requires a full page reload for most interactions.

The Angular SPA is used for the administrative side of the application. Instead of reloading pages, it communicates with the backend through API calls and dynamically updates the interface. This results in a more responsive and interactive experience, especially for CRUD operations such as adding, editing, and deleting trips.

The backend uses MongoDB, a NoSQL database, because it stores data in a flexible, JSON-like format. This aligns well with JavaScript-based applications and allows for easier data handling across the full stack. MongoDB also supports rapid development since it does not require a rigid schema like relational databases.

Functionality

JSON (JavaScript Object Notation) is a data format used to store and transfer data. While it is based on JavaScript syntax, it is not a programming language. Instead, it acts as a structured way to represent data that can be easily transmitted between systems.

In this application, JSON connects the frontend and backend. The Angular SPA sends requests to the API, and the backend responds with JSON data. The frontend then parses this data and renders it to the user. This consistent format allows seamless communication between all parts of the system.

During development, code was refactored to improve organization and efficiency. For example, backend logic was separated into controllers, routes, and models instead of being placed in a single file. On the frontend, Angular components were structured to separate concerns, such as listing trips and handling form input.

Reusable UI components provided several benefits. Components such as trip listings and forms were reused across the application, reducing duplicate code and making updates easier. This improved maintainability and ensured consistency throughout the interface.

Testing

Testing in a full stack application focuses heavily on API endpoints and request methods. The application uses HTTP methods such as GET, POST, PUT, and DELETE to interact with the backend. Each method corresponds to a specific operation, such as retrieving data, creating new entries, updating existing records, or deleting data.

These endpoints were tested using tools like Postman to verify correct responses, status codes, and data handling. Testing ensured that each endpoint behaved as expected under normal conditions.

Security adds complexity to testing because protected routes require authentication. In this project, JWT-based authentication was implemented to secure administrative endpoints. This required testing both authorized and unauthorized access scenarios to confirm that only authenticated users could perform CRUD operations.

Understanding methods, endpoints, and security is essential in full stack development because they define how data flows through the system and how access is controlled.

Reflection

This course helped strengthen my understanding of full stack development by requiring me to build a complete application from frontend to backend. It provided practical experience working with modern technologies such as Angular, Express, MongoDB, and RESTful APIs.

I developed skills in structuring applications, designing APIs, managing databases, and implementing authentication. I also improved my ability to debug issues, refactor code, and build scalable solutions.

One of the most important takeaways was understanding how different components of an application interact. Instead of working on isolated pieces, I now understand how data moves from the database, through the backend, and into the frontend.

Overall, this project has made me a more marketable candidate by giving me hands-on experience with real-world development practices and a complete project that demonstrates my ability to build secure, full stack applications.
