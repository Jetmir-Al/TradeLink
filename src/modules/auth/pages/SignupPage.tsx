import { Link, useNavigate } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import AuthCard from '../components/AuthCard';
import SignupForm from '../forms/SignupForm';
import AuthLayout from '../layout/AuthLayout';
import type { SignupValues } from '../utils/authValidation';
import styles from './styles/SignupPage.module.css';

const SignupPage = () => {
    const navigate = useNavigate();

    const handleRegistered = (values: SignupValues) => {
        const params = new URLSearchParams({ status: 'registration-pending', email: values.email.trim() });
        navigate(`/login?${params.toString()}`);
    };

    return (
        <AuthLayout
            brandTitle="Onboard your entity into the TradeLink supply network."
            brandSummary="Buyers get live tiered pricing across the network. Suppliers get qualified purchase orders, not enquiry spam."
            topAction={
                <>
                    <span className={styles.topHint}>Your organization already has an account?</span>
                    <Button asChild variant="secondary" size="sm">
                        <Link to="/login">Sign in</Link>
                    </Button>
                </>
            }
        >
            <AuthCard
                eyebrow="Organization registration"
                title="Create your TradeLink account"
                subtitle="Step through the business entity that owns the orders, then the representative who owns the login. You can jump back once both steps are open."
                footer={
                    <>
                        <span className={styles.footerText}>
                            Already registered?{' '}
                            <Link className={styles.footerLink} to="/login">
                                Sign in to your workspace
                            </Link>
                        </span>
                        <span className={styles.footerMuted}>
                            Registration is checked against VAT registries and sanctions lists before the workspace opens.
                        </span>
                    </>
                }
            >
                <SignupForm onRegistered={handleRegistered} />
            </AuthCard>
        </AuthLayout>
    );
};

export default SignupPage;
