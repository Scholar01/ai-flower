import { createFileRoute, Outlet, useMatchRoute } from '@tanstack/react-router'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

export const Route = createFileRoute('/_home')({ component: App })

const sidebarItems = [
  {
    label: '工作空间',
    items: [
      {
        label: '项目管理',
        href: '/projects',
      },
      {
        label: '资产管理',
        href: '/assets',
      },
      {
        label: '模版管理',
        href: '/templates',
      },
      {
        label: '文件管理',
        href: '/files',
      },
    ],
  },
  {
    label: '系统配置',
    items: [
      {
        label: '接口管理',
        href: '/api-management',
      },
      {
        label: '存储设置',
        href: '/storage-settings',
      },
    ],
  },
]

function App() {
  const matchRoute = useMatchRoute()
  const activeLabel =
    sidebarItems
      .flatMap((item) => item.items)
      .find((item) => matchRoute({ to: item.href ?? '', fuzzy: true }))?.label ?? ''
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar items={sidebarItems} />
      <main>
        <div className='flex items-center gap-2'>
          <SidebarTrigger />
          <h1 className='text-sm'>{activeLabel}</h1>
        </div>
        <div className='p-2'>
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  )
}
