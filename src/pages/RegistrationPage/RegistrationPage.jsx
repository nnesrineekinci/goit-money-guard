import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx';
import RegistrationForm from '../../components/RegistrationForm/RegistrationForm.jsx';

export default function RegistrationPage() {
  return (
    <AuthLayout variant="dollars">
      <RegistrationForm />
    </AuthLayout>
  );
}
