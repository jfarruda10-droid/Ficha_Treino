import { MuscleGroup } from './types';

const createExercises = (names: string[]) => names.map(name => ({ id: name.toLowerCase().replace(/\s+/g, '-'), name }));

export const MUSCLE_GROUPS: MuscleGroup[] = [
  {
    id: 'biceps',
    name: 'Bíceps',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Rosca direta', 'Rosca simultânea', 'Rosca direta na polia', 'Rosca concentrada',
      'Rosca inclinada', 'Rosca spider', 'Rosca alternada', 'Chin up',
      'Rosca scott', 'Rosca martelo', 'Rosca arrastada (drag curl)', 'Rosca Zottman'
    ])
  },
  {
    id: 'triceps',
    name: 'Tríceps',
    imageUrl: 'https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Tríceps corda', 'Tríceps francês', 'Tríceps com barra reta ou W', 'Supino fechado',
      'Tríceps invertido', 'Paralelas', 'Flexão diamante', 'Tríceps banco',
      'Tríceps coice', 'Rosca testa'
    ])
  },
  {
    id: 'chest',
    name: 'Peito',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Supino inclinado', 'Supino reto', 'Supino declinado', 'Crucifixo',
      'Supino máquina', 'Paralelas', 'Pullover', 'Voador',
      'Flexão de braço', 'CrossOver'
    ])
  },
  {
    id: 'deltoids',
    name: 'Deltoides',
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Desenvolvimento', 'Desenvolvimento Arnold', 'Elevação lateral', 'Elevação frontal',
      'Elevação lateral inclinada', 'Face pull', 'Crucifixo invertido'
    ])
  },
  {
    id: 'traps',
    name: 'Trapézio',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Encolhimento', 'Encolhimento por trás', 'Remada alta'
    ])
  },
  {
    id: 'back',
    name: 'Costas',
    imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Barra-fixa', 'Pulley frente', 'Remada curvada', 'Pulley supinado',
      'Pulley neutro', 'Remada serrote', 'Pull down', 'Remada baixa',
      'Remada cavalinho', 'Remada na máquina', 'Banco Romano'
    ])
  },
  {
    id: 'forearms',
    name: 'Antebraço/Punhos',
    imageUrl: 'https://images.unsplash.com/photo-1591940742878-13aba4b7a34e?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Rosca punho', 'Rosca punho invertida', 'Suspensão na barra', 'Rosca inversa',
      'Rosca martelo', 'Rosca Zottman', 'Rolo de punho'
    ])
  },
  {
    id: 'abs',
    name: 'Abdômen',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Abdominal reto', 'Abdominal na polia', 'Abdominal infra paralelas', 'Prancha abdominal',
      'Abdominal na máquina', 'Abdominal tesoura', 'Abdominal remador', 'Abdominal infra solo',
      'Abdominal cruzado', 'Roda abdominal', 'Abdominal declinado', 'Abdominal lateral'
    ])
  },
  {
    id: 'legs',
    name: 'Pernas',
    imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Agachamento livre', 'Agachamento frontal', 'Agachamento búlgaro', 'Leg press',
      'Leg press horizontal', 'Agachamento hack', 'Stiff', 'Agachamento goblet',
      'Afundo', 'Elevação pélvica', 'Cadeira extensora', 'Mesa flexora',
      'Levantamento terra sumô', 'Flexão nórdica', 'Good morning', 'Agachamento sumô',
      'Cadeira adutora', 'Cadeira abdutora', 'Cadeira flexora', 'Flexora em pé',
      'Agachamento pêndulo', 'Agachamento Smith', 'Coice'
    ])
  },
  {
    id: 'calves',
    name: 'Panturrilhas',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    exercises: createExercises([
      'Elevação de panturrilhas em pé', 'Elevação de panturrilhas no leg press', 'Elevação de panturrilhas sentado'
    ])
  }
];