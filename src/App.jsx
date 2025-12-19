import { Tabs } from "./components/Tabs";

export default function App() {
  const tabs = [
  {
    id: "home",
    label: "Home",
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-400">
          Welcome Home
        </h2>

        <p className="text-gray-300">
          This is the home tab content. Notice how we're using React children
          to pass content to the TabPanel component.
        </p>

        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>React children allow flexible component composition</li>
          <li>Children can be any valid React element</li>
          <li>This makes components reusable and composable</li>
          <li>
            The <code className="text-indigo-400">props.children</code> prop
            contains everything between component tags
          </li>
        </ul>

        <div className="rounded-md bg-indigo-500/10 border border-indigo-500/30 p-4 text-indigo-300 text-sm">
          <strong>Key Concept:</strong> The TabPanel component receives its
          content as children and displays it when the tab is active.
        </div>
      </div>
    ),
  },

  {
    id: "about",
    label: "About",
    content: (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-indigo-400">
          About This Project
        </h2>

        <p className="text-gray-300">
          This tab demonstrates how reusable UI components can be built using
          modern React patterns and Tailwind CSS.
        </p>

        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Built with React functional components</li>
          <li>Styled using utility-first Tailwind CSS</li>
          <li>State-driven tab navigation</li>
        </ul>
      </div>
    ),
  },

  {
    id: "services",
    label: "Services",
    content: (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-indigo-400">
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-gray-700 p-4">
            <h3 className="font-medium text-white">UI Components</h3>
            <p className="text-sm text-gray-400">
              Reusable, scalable UI components built with React.
            </p>
          </div>

          <div className="rounded-lg border border-gray-700 p-4">
            <h3 className="font-medium text-white">Frontend Architecture</h3>
            <p className="text-sm text-gray-400">
              Clean, maintainable frontend structure and patterns.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  {
  id: "contact",
  label: "Contact",
  content: (
    <form className="space-y-4 max-w-md">
      <h2 className="text-xl font-semibold text-indigo-400">
        Contact Us
      </h2>

      <input
        type="text"
        placeholder="Name"
        className="w-full rounded-md bg-neutral-900 border border-gray-700 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full rounded-md bg-neutral-900 border border-gray-700 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
      />

      <textarea
        placeholder="Message"
        rows={4}
        className="w-full rounded-md bg-neutral-900 border border-gray-700 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
      />

      <button
        type="submit"
        className="rounded-md bg-indigo-500 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-600 transition"
      >
        Send
      </button>
    </form>
  ),
}
];
  return (
    <div className="min-h-screen bg-neutral-900 text-white flex justify-center p-10">
      <div className="w-full max-w-4xl rounded-xl bg-neutral-800/80 p-8 shadow-lg">
        <Tabs tabs={tabs} />
      </div>
    </div>
  );
}
