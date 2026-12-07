import SideNavBar from '@/modules/profile/_components/side-navbar';

type UserLayoutProps = {
  children?: React.ReactNode;
  className?: string;
};

export const UserLayout = (props: UserLayoutProps) => {
  const { className } = props;

  return (
    <main className={`${className} flex h-screen min-h-screen w-full`}>
      <SideNavBar />

      <div className="w-full scrollbar-box overflow-y-scroll bg-neutral-200">
        {props.children}
      </div>
    </main>
  );
};
