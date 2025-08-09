async function getProjects() {
  const res = await fetch('https://api.example.com/projects');
  return res.json();
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main>
      <h1>My Projects</h1>
      <ul>
        {projects.map((p: any) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </main>
  );
}
