# Practice Frontend - React JS

Simple React frontend connected with Node backend APIs.

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Default frontend URL:

```txt
http://localhost:5173
```

## Environment variable

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For AWS EC2, replace localhost with your EC2 public IP or domain:

```env
VITE_API_BASE_URL=http://YOUR_EC2_PUBLIC_IP:5000/api
```

## Build for production

```bash
npm run build
```

The production build will be created inside the `dist` folder.
