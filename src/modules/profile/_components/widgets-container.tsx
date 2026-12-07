import { NotesWidget } from './notes-widget';

export const WidgetsContainer: React.FC = () => {
  return (
    <section className="mx-6 -mt-40 mb-6 rounded-md bg-white">
      <NotesWidget />
    </section>
  );
};

export default WidgetsContainer;
