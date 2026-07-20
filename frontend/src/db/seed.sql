INSERT OR IGNORE INTO muscle_groups (name, icon) VALUES
  ('Chest', '💪'),
  ('Back', '🔙'),
  ('Shoulders', '🏋️'),
  ('Legs', '🦵'),
  ('Arms', '💪'),
  ('Core', '🎯'),
  ('Glutes', '🍑'),
  ('Full Body', '🏃');

INSERT OR IGNORE INTO exercises (name, description, muscle_group, secondary_muscles, difficulty, equipment, instructions, tips) VALUES
  ('Push-Up', 'A classic bodyweight exercise for upper body strength.', 'Chest', 'Shoulders, Triceps', 'Beginner', 'None', '1. Start in a plank position.\n2. Lower your body until your chest nearly touches the floor.\n3. Push back up.', 'Keep your core tight.'),
  ('Barbell Squat', 'The king of leg exercises.', 'Legs', 'Glutes, Core', 'Intermediate', 'Barbell, Squat Rack', '1. Place barbell on upper back.\n2. Squat until thighs are parallel.\n3. Drive through heels.', 'Keep chest up.'),
  ('Pull-Up', 'Effective bodyweight back exercise.', 'Back', 'Biceps, Forearms', 'Intermediate', 'Pull-Up Bar', '1. Hang from bar.\n2. Pull up until chin is above bar.\n3. Lower with control.', 'Engage your lats.'),
  ('Plank', 'Core stabilization exercise.', 'Core', 'Shoulders, Glutes', 'Beginner', 'None', '1. Forearm plank position.\n2. Hold body in straight line.\n3. Hold for desired time.', 'Don''t let hips sag.'),
  ('Overhead Press', 'Compound shoulder exercise.', 'Shoulders', 'Triceps, Core', 'Intermediate', 'Barbell or Dumbbells', '1. Hold weight at shoulder height.\n2. Press overhead.\n3. Lower back down.', 'Brace your core.');