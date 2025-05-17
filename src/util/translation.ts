import React from 'react'

// Simple translation function that just returns the key as English text
export function t(key: string): string {
  return key
    .split('.')
    .pop()!
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

// Hook to replace useTranslation
export function useTranslation() {
  return { t }
}

// HOC to replace withTranslation
export function withTranslation(namespace: string) {
  return function withTranslationHOC<P extends { t?: (key: string) => string }>(
    WrappedComponent: React.ComponentType<P>
  ) {
    return function WrappedWithTranslation(props: Omit<P, 't'>) {
      return <WrappedComponent {...(props as P)} t={t} />
    }
  }
}
