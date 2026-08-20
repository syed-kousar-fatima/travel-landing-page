import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { statistics } from '../../data/statistics';

const Statistics = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section ref={ref} className="bg-[#064E3B] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
        {statistics.map((stat) => (
          <div key={stat.id} className="text-center md:text-left flex flex-col md:flex-row items-center gap-4 border-r border-white/10 last:border-none">
            <div className="p-4 bg-white/10 rounded-2xl text-white">
              <stat.icon size={32} />
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-white">
                {inView ? <CountUp end={parseInt(stat.value)} suffix={stat.value.includes('+') ? '+' : stat.value.includes('%') ? '%' : ''} /> : '0'}
              </h3>
              <p className="text-white/70 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
