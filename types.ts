export interface Exercise {
  id: string;
  name: string;
}

export interface MuscleGroup {
  id: string;
  name: string;
  imageUrl: string; // URL for the specific muscle group image
  exercises: Exercise[];
}

export interface WorkoutLog {
  id: string;
  exerciseId: string;
  exerciseName: string; // Stored for easier display if exercise list changes
  groupName: string;
  date: string; // ISO date string
  weight: number;
  reps: number;
  timestamp: number;
}

export interface ChartDataPoint {
  date: string;
  weight: number;
  reps: number;
}