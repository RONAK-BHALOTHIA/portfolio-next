
type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function getHealthData(): Promise<Todo> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch health data.");
  }

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">Health Check</h1>

      <div className="rounded-lg border p-6 shadow-md">
        <p>
          <strong>Status:</strong> ✅ API Connected Successfully
        </p>

        <p className="mt-3">
          <strong>Todo ID:</strong> {data.id}
        </p>

        <p className="mt-3">
          <strong>Title:</strong> {data.title}
        </p>

        <p className="mt-3">
          <strong>Completed:</strong>{" "}
          {data.completed ? "Yes" : "No"}
        </p>
      </div>
    </main>
  );
}