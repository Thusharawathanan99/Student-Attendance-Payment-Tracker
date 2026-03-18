import Navbar from "../components/Navbar.jsx";

function Placeholder({ title }) {
  return (
    <div className="flex-1 p-8">
      <Navbar title={title} />
      <div className="bg-white/5 border border-white/10 p-12 rounded-xl text-center">
        <h3 className="text-2xl font-bold text-white mb-2">{title} Module</h3>
        <p className="text-gray-400">This feature is currently under development for the institute portal.</p>
      </div>
    </div>
  );
}

export const Courses = () => <Placeholder title="Courses" />;
export const Settings = () => <Placeholder title="Settings" />;
