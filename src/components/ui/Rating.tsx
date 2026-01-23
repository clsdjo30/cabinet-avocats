import { Fragment } from 'react'
import Icon from './Icon'

interface RatingProps {
  value: number
  className?: string
}

export default function Rating({ value }: RatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, index) => (
        <Fragment key={index}>
          <Icon
            name="star"
            className={index < value ? 'h-4 w-4 text-secondary' : 'h-4 w-4 text-muted-foreground/40'}
          />
        </Fragment>
      ))}
    </div>
  )
}
