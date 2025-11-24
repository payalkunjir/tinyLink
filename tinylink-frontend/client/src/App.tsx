import CreateLink from './Pages/CreateLink';
import LinksList from './Pages/LinksList';
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <div className="mx-auto">TinyLink</div>
      </header>
      <main className="">
        <CreateLink />
        <LinksList />
      </main>
    </div>
  );
}
