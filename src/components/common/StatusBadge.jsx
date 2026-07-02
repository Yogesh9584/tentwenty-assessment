import { STATUS_BADGE_STYLES } from "../../constants/status";

const StatusBadge = ({ status }) => {
  const styles = STATUS_BADGE_STYLES[status] ?? "bg-surface-muted text-text-secondary";

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold ${styles}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
