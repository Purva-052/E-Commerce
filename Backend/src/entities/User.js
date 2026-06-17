import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  tableName: "users",

  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },

    name: {
      type: "varchar",
      length: 100,
    },

    email: {
      type: "varchar",
      length: 100,
      unique: true,
    },

    password: {
      type: "text",
    },

    created_at: {
      type: "timestamp",
      createDate: true,
      name: "created_at",
    },
  },
});
