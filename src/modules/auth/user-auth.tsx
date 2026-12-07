import { UserAuthForm } from './_components/user-auth-form';

const UserAuth: React.FC = () => {
  return (
    <div className="flex h-screen items-center bg-auth-bg bg-cover bg-center bg-no-repeat">
      <UserAuthForm />
    </div>
  );
};

export default UserAuth;
