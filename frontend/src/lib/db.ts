import Database from 'better-sqlite3';
import path from 'path';

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  const dbPath = process.env.SQLITE_DB_PATH || '/tmp/app.db';
  _db = new Database(dbPath);
  _db.pragma('journal_mode = WAL');
  _db.pragma('foreign_keys = ON');

  // Auto-migrate
  _db.exec(`
    CREATE TABLE IF NOT EXISTS muscle_groups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      muscle_group TEXT NOT NULL,
      secondary_muscles TEXT,
      difficulty TEXT NOT NULL,
      equipment TEXT,
      instructions TEXT NOT NULL,
      tips TEXT,
      image_url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Seed if empty
  const count = _db.prepare('SELECT COUNT(*) as c FROM muscle_groups').get() as any;
  if (count.c === 0) {
    const insertMg = _db.prepare('INSERT OR IGNORE INTO muscle_groups (name, icon) VALUES (?, ?)');
    const groups = [
      ['Chest', '💪'], ['Back', '🔙'], ['Shoulders', '🏋️'], ['Legs', '🦵'],
      ['Arms', '💪'], ['Core', '🎯'], ['Glutes', '🍑'], ['Full Body', '🏃']
    ];
    for (const [name, icon] of groups) insertMg.run(name, icon);

    const insertEx = _db.prepare(`INSERT OR IGNORE INTO exercises (name, description, muscle_group, secondary_muscles, difficulty, equipment, instructions, tips, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    const exercises = [
      ['Push-Up', 'A classic bodyweight exercise for upper body strength.', 'Chest', 'Shoulders, Triceps', 'Beginner', 'None', '1. Start in a plank position.\n2. Lower your body until your chest nearly touches the floor.\n3. Push back up to the starting position.', 'Keep your core tight and body in a straight line.', null],
      ['Barbell Squat', 'The king of leg exercises for building lower body strength.', 'Legs', 'Glutes, Core', 'Intermediate', 'Barbell, Squat Rack', '1. Place the barbell on your upper back.\n2. Stand with feet shoulder-width apart.\n3. Lower your hips until thighs are parallel to the floor.\n4. Drive through your heels to stand back up.', 'Keep your chest up and knees tracking over your toes.', null],
      ['Pull-Up', 'An effective bodyweight exercise for back and biceps.', 'Back', 'Biceps, Forearms', 'Intermediate', 'Pull-Up Bar', '1. Hang from the bar with palms facing away.\n2. Pull yourself up until your chin is above the bar.\n3. Lower yourself with control.', 'Engage your lats and avoid swinging.', null],
      ['Plank', 'A core stabilization exercise for beginners.', 'Core', 'Shoulders, Glutes', 'Beginner', 'None', '1. Start in a forearm plank position.\n2. Keep your body in a straight line from head to heels.\n3. Hold the position for the desired duration.', 'Breathe steadily and don\'t let your hips sag.', null],
      ['Overhead Press', 'A compound shoulder exercise using a barbell or dumbbells.', 'Shoulders', 'Triceps, Core', 'Intermediate', 'Barbell or Dumbbells', '1. Hold the weight at shoulder height.\n2. Press the weight overhead until arms are fully extended.\n3. Lower the weight back to shoulder height.', 'Brace your core and avoid arching your back.', null],
    ];
    for (const e of exercises) insertEx.run(...e);
  }

  return _db;
}