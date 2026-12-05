import { Award, Briefcase, CalendarClock, Send } from 'lucide-react';

function StatsCards({ stats }) {
  const cards = [
    { label: 'Total Applications', value: stats.total, icon: Briefcase, tone: 'blue' },
    { label: 'Applied', value: stats.applied, icon: Send, tone: 'sky' },
    { label: 'Interviews', value: stats.interviews, icon: CalendarClock, tone: 'amber' },
    { label: 'Offers', value: stats.offers, icon: Award, tone: 'green' },
  ];

  return (
    <section className="stats-grid" aria-label="Application statistics">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="stat-card" key={card.label}>
            <div>
              <div className="stat-label">{card.label}</div>
              <div className="stat-value">{card.value}</div>
            </div>
            <div className={`stat-icon ${card.tone}`}>
              <Icon size={17} />
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default StatsCards;
