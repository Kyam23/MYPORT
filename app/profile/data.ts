export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
}

export const profiles: UserProfile[] = [
  { id: "1", name: "April Jhon", age: 21, bio: "Student and web developer." },
  { id: "2", name: "jefel pogi", age: 25, bio: "Learning Next.js." },
  { id: "3", name: "daro pogi", age: 45, bio: "learning typescript." },

];

export function getProfileById(id: string) {
  return profiles.find((p) => p.id === id);
}