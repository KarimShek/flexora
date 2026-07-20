export interface Exercise {
  id: number;
  name: string;
  description: string;
  muscle_group: string;
  secondary_muscles?: string;
  difficulty: string;
  equipment?: string;
  instructions: string;
  tips?: string;
  image_url?: string;
  created_at: string;
}

export interface MuscleGroup {
  id: number;
  name: string;
  icon?: string;
}