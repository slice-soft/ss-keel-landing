export const layers = [
  { key: 'module',     color: 'blue',   code: 'app.Use(users.NewModule(logger))' },
  { key: 'controller', color: 'cyan',   code: 'httpx.POST("/users", c.Create)' },
  { key: 'service',    color: 'purple', code: 'func (s *UsersService) Create(dto CreateUserDTO)' },
  { key: 'repository', color: 'green',  code: 'type Repository[T, ID, Q, P any] interface' },
] as const;
