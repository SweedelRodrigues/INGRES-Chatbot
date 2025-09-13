import INGRESApp from './components/ui/INGRESApp';

export default function Home() {
  return (
    <div>
      {/* Test if basic Tailwind works */}
      <div className="bg-blue-500 text-white p-4 m-4 rounded">
        Tailwind Test - This should be blue
      </div>
      <INGRESApp />
    </div>
  );
}