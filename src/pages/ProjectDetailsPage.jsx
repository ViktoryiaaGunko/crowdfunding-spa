import { useParams } from 'react-router-dom';

function ProjectDetailsPage() {
  const { id } = useParams();

  return (
    <main className="page">
      <h1>Проект #{id}</h1>
      <p>Заглушка страницы проекта.</p>
    </main>
  );
}

export default ProjectDetailsPage;
