import { useState } from 'react';
import { Outlet } from 'react-router';
import { Drawer, DrawerContent, DrawerTitle } from '../../ui/Drawer/Drawer';
import { TooltipProvider } from '../../ui/Tooltip/Tooltip';
import { ToastProvider } from '../../ui/Toast/Toast';
import { NotificationsProvider } from '../../../modules/notifications/NotificationsProvider';
import Navbar from '../Navbar/Navbar';
import Sidebar from '../Sidebar/Sidebar';
import styles from '../styles/AppLayout.module.css';

const AppLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <TooltipProvider delayDuration={200}>
            <ToastProvider>
                <NotificationsProvider>
                    <div className={styles.shell}>
                        <Sidebar
                            variant="desktop"
                            collapsed={collapsed}
                            onToggleCollapse={() => setCollapsed((value) => !value)}
                        />

                        <div className={styles.column}>
                            <Navbar onOpenDrawer={() => setDrawerOpen(true)} />
                            <main className={styles.main}>
                                <Outlet />
                            </main>
                        </div>
                    </div>

                    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
                        <DrawerContent>
                            <DrawerTitle className={styles.drawerTitle}>TradeLink navigation</DrawerTitle>
                            <Sidebar variant="drawer" onNavigate={() => setDrawerOpen(false)} />
                        </DrawerContent>
                    </Drawer>
                </NotificationsProvider>
            </ToastProvider>
        </TooltipProvider>
    );
};

export default AppLayout;