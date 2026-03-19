/**
 * Stats Component
 * 
 * Displays key performance metrics in a bold, eye-catching banner.
 */
const Stats = () => {
  // Array of statistics to display
  const stats = [
    { label: "Businesses Consulted", value: "150+" },
    { label: "Projects Completed", value: "200+" },
    { label: "Years Experience", value: "10+" },
    { label: "Clients Served", value: "500+" },
  ];

  return (
    <section className="py-20 bg-gold-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center text-navy-950">
              {/* Large, bold statistic value */}
              <p className="text-5xl font-serif font-bold mb-2">{s.value}</p>
              {/* Descriptive label for the statistic */}
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
