# CampusEats

CampusEats is split into three deployable parts:

- `services/user-service/UserService.Api`: registration, login, and `GET /api/auth/me`
- `services/menu-service/MenuService.Api`: public menu reads and admin-only menu CRUD
- `campuseats-dashboard`: React + Vite frontend

## Local Docker Run

```bash
docker compose up --build
```

Default local URLs:

- Frontend: `http://localhost:5173`
- User service: `http://localhost:5066`
- Menu service: `http://localhost:5067`

Both backend services must use the same JWT settings so tokens issued by the user service can be accepted by the menu service.
