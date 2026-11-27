# PeopleDesk — Angular 22 Employee Management

A modern standalone Angular frontend connected to your Spring Boot `EmployeeController`.

## Included

- Employee list with search, refresh, employee count and payroll summary
- Add employee
- Get employee by ID (used to populate the edit form)
- Update employee
- Delete employee with confirmation
- Responsive dashboard layout and 404 page
- Reactive form validation and API error messages

## Important: backend URL

Your controller uses:

```java
@RequestMapping("/employees")
```

So the frontend is configured for:

```text
http://localhost:8080/employees
```

The uploaded AngularIntegration.pdf describes a different singular endpoint (`/employee`). This project intentionally follows the controller you pasted. If your backend actually uses another port or base path, update `src/environments/environment.ts`.

## Requirements

- Node.js `22.22.3+` or a compatible Node 24/26 release supported by Angular 22
- npm
- Spring Boot backend running on port 8080

Check Node/npm:

```bash
node -v
npm -v
```

## Run the frontend

From this project folder:

```bash
npm install
npm start
```

Open:

```text
http://localhost:4200
```

Production build:

```bash
npm run build
```

## Backend CORS

Your controller already allows `http://localhost:4200`:

```java
@CrossOrigin(origins = "http://localhost:4200")
```

That is sufficient for this local frontend origin.

## API mapping

| Frontend action | HTTP | Backend endpoint |
|---|---|---|
| List employees | GET | `/employees` |
| Add employee | POST | `/employees` |
| Load employee for editing | GET | `/employees/{id}` |
| Update employee | PUT | `/employees/{id}` |
| Delete employee | DELETE | `/employees/{id}` |

The create/update request body uses `name`, `dept`, `age`, and `salary`. It does not send `id`; the backend/database generates the ID.

## Project structure

```text
employee-management-angular22/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── public/
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    ├── environments/
    │   └── environment.ts
    └── app/
        ├── app.component.ts
        ├── app.routes.ts
        ├── models/
        │   └── employee.ts
        ├── services/
        │   └── employee.service.ts
        └── pages/
            ├── employee-list/
            │   ├── employee-list.component.ts
            │   └── employee-list.component.html
            ├── employee-form/
            │   ├── employee-form.component.ts
            │   └── employee-form.component.html
            └── not-found/
                └── not-found.component.ts
```

## Notes

This project uses Angular's modern standalone architecture and `bootstrapApplication`, not the older NgModule/non-standalone structure in the PDF. It uses Angular 22.3.1 package versions. The Angular 22 compatibility table requires a supported Node.js version; check the official Angular version compatibility page if your machine has an older Node version.
