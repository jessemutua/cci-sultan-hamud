import { Link } from 'react-router-dom';

export default function MinistryCard({ ministry }) {
  return (
    <Link
      to={`/ministries/${ministry._id}`}
      className="bg-white rounded-lg shadow border border-brand-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow"
    >
      {ministry.imageUrl ? (
        <img src={ministry.imageUrl} alt={ministry.name} className="h-40 w-full object-cover" />
      ) : (
        <div className="h-40 w-full bg-brand-100 flex items-center justify-center text-brand-400 font-serif">
          CCI Sultan Hamud
        </div>
      )}
      <div className="p-4 flex-1">
        <h3 className="font-serif text-lg font-semibold text-brand-900">{ministry.name}</h3>
        {ministry.leaderName && (
          <p className="text-xs text-gold uppercase tracking-wide mt-1">
            {ministry.leaderRole}: {ministry.leaderName}
          </p>
        )}
        {ministry.description && (
          <p className="text-sm text-brand-700 mt-2 line-clamp-3">{ministry.description}</p>
        )}
      </div>
    </Link>
  );
}
