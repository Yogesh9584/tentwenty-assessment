const ProjectBadge = ({ name }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700 whitespace-nowrap">
      {name}
    </span>
  );
};

export default ProjectBadge;
