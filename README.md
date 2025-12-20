Expense Sharing Backend System

The system exposes a set of RESTful APIs that enable users to create groups, record shared expenses, and compute outstanding balances between participants.The implementation prioritises clear API contracts, modular architecture, and correctness of business logic, while remaining flexible for future enhancements.

Functional Requirements
The backend supports the following operations:
->User creation and retrieval
->Group creation with multiple members
->Recording shared expenses within a group
->Equal expense splitting among participants
->Balance computation (who owes whom)
->Simplified net balances

Layered Architecture:
->Routes layer: Defines HTTP endpoints and request mapping
->Controller layer: Encapsulates business logic
->Data layer: Abstracts data storage
->Application layer: Configures middleware and routing
->Server layer: Handles application bootstrap

RESTful API Design
All functionalities are exposed through RESTful APIs using standard HTTP methods and JSON payloads.

Key Endpoints:
->POST /users – Create a new user
->GET /users – Retrieve all users
->POST /groups – Create a new group
->GET /groups/:id – Retrieve group details
->POST /expenses – Add a shared expense
->GET /balances – Compute and retrieve balances

Data Storage Strategy:
MongoDB Atlas

Reasons for choosing MongoDB Atlas:
->Schema flexibility suitable for evolving data models
->Cloud-hosted and highly available
->Eliminates local database setup overhead
->Seamless integration with Node.js using Mongoose

Data Modeling:
->User: Stores user details
->Group: Stores group information and member references
->Expense: Stores expense details, payer, group, and split information

Expense Splitting Logic:
->The backend currently supports equal split expenses:
->The total expense amount is divided equally among all participants
->The payer is credited with the total amount
->Each participant (except the payer) incurs a proportional liability
