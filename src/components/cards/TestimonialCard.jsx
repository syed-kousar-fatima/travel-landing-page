
import { HiStar } from 'react-icons/hi';
import { FaQuoteRight } from 'react-icons/fa'; 
import Card from '../ui/Card';

const TestimonialCard = ({ testimonial }) => {
  return (
    <Card className="p-8 relative h-full flex flex-col justify-between">
      <FaQuoteRight className="absolute top-6 right-8 text-slate-100 dark:text-slate-700 w-12 h-12 -z-0" />
      
      <div className="relative z-10">
        <div className="flex gap-1 mb-6 text-brand-secondary">
          {[...Array(5)].map((_, i) => (
            <HiStar key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
          ))}
        </div>

        <p className="font-para italic text-slate-600 dark:text-slate-300 mb-8 leading-relaxed text-lg">
          "{testimonial.review}"
        </p>

        <div className="flex items-center gap-4 mt-auto">
          <img 
            src={testimonial.userImage} 
            alt={testimonial.userName} 
            className="w-14 h-14 rounded-full object-cover border-2 border-brand-primary shadow-md"
          />
          <div>
            <h4 className="font-heading font-bold text-slate-900 dark:text-white">
              {testimonial.userName}
            </h4>
            <p className="text-xs text-brand-primary font-body font-bold uppercase tracking-wider">
              Visited {testimonial.destination}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;
