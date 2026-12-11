nextjs + betterauth  
drizzle + postgres  
docker
tailwind + shadcn
## Getting Started

clone repo
```bash
git clone https://github.com/MahiroKamui/starter-template.git
```
install all packages
```bash
npm install
```
then run these 3 commands in order
```bash
npx auth generate
------------------------
npx drizzle-kit generate
------------------------
npx drizzle-kit migrate
```
edit username, password and database name in *root/compose.yaml*  
make a .env and use the fields shown in .env.example


to start development, run
```bash
npm run dev
```

page shows up at [http://localhost:3000](http://localhost:3000) 




### dev
all db changes with better-auth needs to be moved from root/auth-schema.ts **--->** root/db/schema.ts
