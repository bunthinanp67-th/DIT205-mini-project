import { defineConfig } from "@prisma/cli";

export default defineConfig({
  datasources: {
    db: {
      adapter: "mysql",
      url: process.env.DATABASE_URL!,
    },
  },
});
