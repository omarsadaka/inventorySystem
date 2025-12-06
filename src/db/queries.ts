import { executeSql } from "./database";

export const DB = {
  getAll: async (table: string) => {
    const result = await executeSql(`SELECT * FROM ${table}`);
    return result[0].rows.raw();
  },

  getById: async (table: string, id: number) => {
    const result = await executeSql(
      `SELECT * FROM ${table} WHERE id = ?`,
      [id]
    );
    return result[0].rows.raw()[0];
  },

  insert: async (table: string, fields: string[], values: any[]) => {
    const placeholders = fields.map(() => "?").join(",");
    const sql = `INSERT INTO ${table} (${fields.join(",")}) VALUES (${placeholders})`;
    return executeSql(sql, values);
  },

  update: async (table: string, fields: string[], values: any[], id: number) => {
    const setPart = fields.map(f => `${f} = ?`).join(",");
    const sql = `UPDATE ${table} SET ${setPart} WHERE id = ?`;
    return executeSql(sql, [...values, id]);
  },

  delete: async (table: string, id: number) => {
    return executeSql(`DELETE FROM ${table} WHERE id = ?`, [id]);
  },
};