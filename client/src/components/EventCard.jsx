export default function EventCard({ event }) {
  const date = new Date(event.date);
  const dateLabel = date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeLabel = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="bg-white rounded-lg shadow border border-brand-100 overflow-hidden flex flex-col">
      {event.imageUrl ? (
        <img src={event.imageUrl} alt={event.title} className="h-44 w-full object-cover" />
      ) : (
        <div className="h-44 w-full bg-brand-100 flex items-center justify-center text-brand-400 font-serif">
          CCI Sultan Hamud
        </div>
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="text-xs uppercase tracking-wide text-gold font-semibold">
          {event.category}
        </span>
        <h3 className="font-serif text-lg font-semibold text-brand-900">{event.title}</h3>
        <p className="text-sm text-brand-700">
          {dateLabel} · {timeLabel}
        </p>
        <p className="text-sm text-brand-600">{event.location}</p>
        {event.description && (
          <p className="text-sm text-brand-800 mt-2 line-clamp-3">{event.description}</p>
        )}
      </div>
    </div>
  );
}
