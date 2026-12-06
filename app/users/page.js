import Counter from "@/app/_components/Counter";

export const metadata = {
  title: "Users (Server -> Client props)",
};

// Серверна компонента: дані завантажуються на сервері
export default async function Page() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="space-y-8">
      <h1 className="text-4xl text-accent-400 font-medium">Users</h1>

      {/* передача даних від серверної компоненти до клієнтської через props */}
      <Counter usersCount={users.length} />

      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="text-lg">
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
