import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Container from './Container'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import { siteConfig } from '../../data/site'
import { cn } from '../../lib/cn'

export default function Header() {
  const [open, setOpen] = useState(false)

  const navigation = siteConfig.navigation

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link to="/" className="flex flex-col text-sm font-semibold text-primary">
          <span className="text-base tracking-tight">{siteConfig.name}</span>
          <span className="text-xs font-normal text-muted-foreground">{siteConfig.baseline}</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-primary/80 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn('transition-colors hover:text-primary', isActive && 'text-primary')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Button asChild>
            <Link to="/contact">Prendre rendez-vous</Link>
          </Button>
        </div>

        <button
          className="flex items-center justify-center rounded-full border p-2 text-primary md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </Container>

      {open && (
        <div className="border-t bg-white md:hidden">
          <Container className="flex flex-col gap-4 py-6">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn('text-base font-semibold text-primary/80', isActive && 'text-primary')
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild fullWidth>
              <Link to="/contact">Planifier un appel</Link>
            </Button>
            <div className="text-sm text-muted-foreground">
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.email}</p>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
