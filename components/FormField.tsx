'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  textarea?: boolean
  rows?: number
}

const FormField = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
  ({ label, error, textarea, rows = 4, className, ...props }, ref) => {
    const baseClasses = "w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
    const errorClasses = error ? "border-red-500 focus:ring-red-500" : ""

    return (
      <div className="mb-4 md:mb-6">
        <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
          {label}
          {props.required && <span className="text-red-400 ml-1">*</span>}
        </label>
        {textarea ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            rows={rows}
            className={cn(baseClasses, errorClasses, className)}
            {...(props as any)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            className={cn(baseClasses, errorClasses, className)}
            {...props}
          />
        )}
        {error && (
          <p className="mt-1 text-xs sm:text-sm text-red-400">{error}</p>
        )}
      </div>
    )
  }
)

FormField.displayName = 'FormField'

export default FormField
