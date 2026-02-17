import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function calculateAge(dob: string): string {
  const birth = new Date(dob + 'T00:00:00')
  const now = new Date()
  const diffMs = now.getTime() - birth.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const weeks = Math.floor(diffDays / 7)

  if (weeks < 1) return `${diffDays} days old`
  if (weeks < 12) return `${weeks} weeks old`
  const months = Math.floor(diffDays / 30.44)
  return `${months} months old`
}
