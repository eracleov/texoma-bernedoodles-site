import { cn } from '@/lib/utils'
import { TextareaHTMLAttributes, forwardRef } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const textareaId = id || label.toLowerCase().replace(/\s+/g, '-')
    return (
      <div>
        <label htmlFor={textareaId} className="block text-sm font-semibold text-chocolate-700 mb-1">
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-chocolate-800 placeholder:text-chocolate-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-shadow resize-y min-h-[120px]',
            error && 'border-red-400 focus:ring-red-400',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'
