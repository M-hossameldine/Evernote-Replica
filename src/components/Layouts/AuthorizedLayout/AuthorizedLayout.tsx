import SideNavBar from '@/modules/profile/_components/side-navbar';

type AuthorizedLayoutProps = {
  children?: React.ReactNode;
  className?: string;
};

export const AuthorizedLayout = (props: AuthorizedLayoutProps) => {
  const { className } = props;

  return (
    <main className={`${className} flex h-screen min-h-screen w-full`}>
      <SideNavBar />

      <div className="scrollbar-box w-full overflow-y-scroll bg-neutral-200">
        {props.children}
      </div>
    </main>
  );
};
