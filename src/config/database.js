import Database from 'better-sqlite3';
import { join } from 'path';

const DB_PATH = join(process.cwd(), 'database.db');

const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS vehiculos (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      driver    TEXT    NOT NULL,
      car       TEXT    NOT NULL,
      plate     TEXT    NOT NULL UNIQUE,
      zona      TEXT    NOT NULL,
      available INTEGER NOT NULL DEFAULT 1
    );

    INSERT OR IGNORE INTO vehiculos (driver, car, plate, zona, available) VALUES
      ('Carlos', 'Toyota', 'AAA111', 'norte', 1),
      ('Ana',    'Kia',    'BBB222', 'sur',   0),
      ('Luis',   'Hyundai','CCC333', 'centro',1),
      ('Maria',  'Chevrolet','DDD444','centro',1),
      ('Pedro',  'Nissan', 'EEE555', 'oriente',0);
  `);

  console.log('Base de datos inicializada en:', DB_PATH);
}

export { db, initDB };