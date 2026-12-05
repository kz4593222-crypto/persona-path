import type { Answers } from './questionnaire';
import type { Gender, GoalId } from './goals';
import { goals } from './goals';

// Holds a just-finished questionnaire only for this tab while the person signs in
// (sign-in may reload the page); it is cleared as soon as it is saved to the account.
const KEY = 'fitness-pending-plan';
export type PendingPlan = { gender: Gender; goal: GoalId; answers: Answers; startedAt: string };

export function stashPendingPlan(plan: Omit<PendingPlan, 'startedAt'> & { startedAt?: string }) {
  const previous = readPendingPlan();
  const startedAt = plan.startedAt ?? (previous?.gender === plan.gender && previous.goal === plan.goal ? previous.startedAt : new Date().toISOString());
  sessionStorage.setItem(KEY, JSON.stringify({ ...plan, startedAt }));
}

export function readPendingPlan(): PendingPlan | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Record<string, unknown>;
    const gender = value['gender'];
    const goal = value['goal'];
    const answers = value['answers'];
    if ((gender !== 'male' && gender !== 'female') || typeof goal !== 'string' || !goals.some(item => item.id === goal) || !answers || typeof answers !== 'object' || Array.isArray(answers)) return null;
    const savedStart = value['startedAt'];
    const startedAt = typeof savedStart === 'string' && !Number.isNaN(Date.parse(savedStart)) ? savedStart : new Date().toISOString();
    return { gender: gender as Gender, goal: goal as GoalId, answers: answers as Answers, startedAt };
  } catch { return null; }
}

export function readLocalFitnessPlan() {
  const plan = readPendingPlan();
  return plan ? { ...plan, plan_started_at: plan.startedAt } : null;
}

export function clearPendingPlan() {
  sessionStorage.removeItem(KEY);
}
