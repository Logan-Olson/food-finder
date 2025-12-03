import Navigation from './navigation/Navigation';
import * as SQLite from "expo-sqlite";
import { useEffect } from "react";

const db = SQLite.openDatabaseSync("favorites.db");

export default function App() {
  useEffect(() => {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT,
        amenity TEXT,
        lat REAL,
        lon REAL
      );
    `);
  }, []);

  return <Navigation />;
}
