import { Link, useSearchParams } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import AuthCard from '../components/AuthCard';
import FormBanner from '../components/FormBanner';
import type { FormBannerProps } from '../components/FormBanner';
import LoginForm from '../forms/LoginForm';
import AuthLayout from '../layout/AuthLayout';
import styles from './styles/LoginPage.module.css';

const STATUS_BANNERS: Record<string, FormBannerProps> = {
    'registration-pending': {
        variant: 'warning',
        title: 'Organization registration is under review',
        children: (
            <>
                Our compliance team is validating your VAT number and representative details. You will get workspace access by
                email, usually within one business day.
            </>
            )
    },
    unverified: {
        variant: 'warning',
        title: 'Work email is not verified',
        children: (
            <>
                Open the verification link we sent to your company address. Requests a new link from your procurement admin if
                it is missing.
            </>
        )
    },
    revoked: {
        variant: 'danger',
        title: 'Access to this organization was revoked',
        children: <>Your seat was closed by an administrator or the entity failed periodic KYB review.</>
    },
    'signed-out': {
        variant: 'info',
        title: 'You are signed out',
        children: <>Session tokens for this workstation were cleared.</>
    }
};

const LoginPage = () => {
    const [searchParams] = useSearchParams();
    const status = searchParams.get('status') ?? '';
    const email = searchParams.get('email') ?? '';
    const banner = STATUS_BANNERS[status];

    return (
        <AuthLayout
            topAction={
                <>
                    <span className={styles.topHint}>No organization account yet?</span>
                    <Button asChild variant="secondary" size="sm">
                        <Link to="/register">Create one</Link>
                    </Button>
                </>
            }
        >
            <AuthCard
                eyebrow="Corporate access"
                title="Sign in to TradeLink"
                subtitle="Use the work address your procurement admin invited. Sessions are bound to a single buyer or supplier entity."
                footer={
                    <>
                        <span className={styles.footerText}>
                            Registering a new distributor or buying group?{' '}
                            <Link className={styles.footerLink} to="/register">
                                Create an organization account
                            </Link>
                        </span>
                        <span className={styles.footerMuted}>Trouble signing in? Contact your organization administrator.</span>
                    </>
                }
            >
                {banner ? (
                    <FormBanner variant={banner.variant} title={banner.title}>
                        {banner.children}
                    </FormBanner>
                ) : null}
                <LoginForm defaultEmail={email} />
            </AuthCard>
        </AuthLayout>
    );
};

export default LoginPage;
