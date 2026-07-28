```
|-/projex
├── docs
│   ├── configurations.md
│   ├── folder-structure.md
│   └── scripts.md
├── package.json
├── pnpm-lock.yaml
├── prisma
│   ├── default
│   │   ├── member.ts
│   │   └── projects.ts
│   ├── schema.prisma
│   └── seed.ts
├── prisma.config.ts
├── readme.md
├── src
│   ├── app.ts
│   ├── configs
│   │   └── env.ts
│   ├── lib
│   │   ├── prisma.ts
│   │   └── supabase.ts
│   ├── middleware
│   │   ├── authMiddleware.ts
│   │   ├── errorMiddleware.ts
│   │   ├── notFoundMiddleware.ts
│   │   └── requestLoggerMiddleware.ts
│   ├── modules
│   │   ├── archives
│   │   │   ├── archive.api.routes.ts
│   │   │   ├── archive.controller.ts
│   │   │   ├── archive.service.ts
│   │   │   └── archive.web.routes.ts
│   │   ├── auth
│   │   │   ├── auth.api.routes.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.web.routes.ts
│   │   │   ├── schema
│   │   │   │   └── auth.schema.ts
│   │   │   ├── types
│   │   │   │   └── auth.types.ts
│   │   │   ├── utilities
│   │   │   │   ├── createToken.ts
│   │   │   │   ├── hashPassword.ts
│   │   │   │   ├── redirect.ts
│   │   │   │   └── verifyToken.ts
│   │   │   └── validators
│   │   │       └── auth.validation.ts
│   │   ├── dashboard
│   │   │   ├── dashboard.controller.ts
│   │   │   ├── dashboard.service.ts
│   │   │   └── dashboard.web.routes.ts
│   │   ├── index.ts
│   │   ├── members
│   │   │   ├── member.controller.ts
│   │   │   ├── member.service.ts
│   │   │   ├── member.web.routes.ts
│   │   │   ├── memeber.api.routes.ts
│   │   │   └── types
│   │   │       └── member.types.ts
│   │   └── projects
│   │       ├── project.api.routes.ts
│   │       ├── project.controller.ts
│   │       ├── project.service.ts
│   │       ├── project.web.routes.ts
│   │       └── types
│   │           └── project.types.ts
│   ├── public
│   │   ├── global.css
│   │   └── script.js
│   ├── server.ts
│   ├── shared
│   │   ├── types
│   │   │   └── requestParams.ts
│   │   └── utilities
│   │       └── upload.ts
│   ├── types
│   │   └── fastify.d.ts
│   └── views
│       ├── archives.ejs
│       ├── components
│       │   ├── createMemberFrom.ejs
│       │   ├── createProjectForm.ejs
│       │   └── updateProjectForm.ejs
│       ├── dashboard.ejs
│       ├── error.ejs
│       ├── home.ejs
│       ├── layouts
│       │   ├── app.ejs
│       │   ├── auth.ejs
│       │   └── error.ejs
│       ├── login.ejs
│       ├── members.ejs
│       ├── notfound.ejs
│       ├── partials
│       │   ├── navbar.ejs
│       │   └── sidebar.ejs
│       └── projects.ejs
└── tsconfig.json
```