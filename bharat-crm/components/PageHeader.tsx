interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4 lg:mb-6">
      <div>
        <h1 className="text-lg lg:text-xl font-bold text-text-primary font-lexend">{title}</h1>
        {subtitle && <p className="text-xs lg:text-sm text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      {actions && (
        <div className="flex items-center gap-2 flex-shrink-0">
          {actions}
        </div>
      )}
    </div>
  )
}
