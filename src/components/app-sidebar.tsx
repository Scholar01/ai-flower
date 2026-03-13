import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

interface SidebarItem {
  label: string
  href?: string
  items?: SidebarItem[]
}

export function AppSidebar({ items }: { items: SidebarItem[] }) {
  const matchRoute = useMatchRoute()

  return (
    <Sidebar>
      <SidebarHeader className='flex items-center gap-2'>
        <img src='/favicon.ico' alt='Logo' className='h-10 w-10' />
        <h1 className='text-xl font-bold'>AI Flower</h1>
      </SidebarHeader>
      <SidebarContent>
        {items.map((item) => (
          <SidebarGroup key={item.label}>
            <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items?.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={!!matchRoute({ to: item.href ?? '', fuzzy: true })}
                      render={<Link to={item.href}>{item.label}</Link>}
                    ></SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
