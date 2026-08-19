
import { HiHeart, HiOutlineHeart, HiStar, HiLocationMarker } from 'react-icons/hi';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import useWishlist from '../../hooks/useWishlist';

const DestinationCard = ({ destination, onExplore }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(destination.id);
  
  const inrPrice = (destination.price * 84).toLocaleString('en-IN');

  return (
    <Card className="group h-full flex flex-col">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(destination);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all z-10"
        >
          {isWishlisted ? (
            <HiHeart className="text-red-500 w-6 h-6" />
          ) : (
            <HiOutlineHeart className="w-6 h-6" />
          )}
        </button>

        <div className="absolute bottom-4 left-4">
          <Badge variant="glass" className="py-2 px-3 flex flex-col items-start leading-tight">
            <span className="text-sm font-bold">${destination.price}</span>
            <span className="text-[10px] font-medium opacity-90">₹{inrPrice}</span>
          </Badge>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-primary transition-colors truncate">
              {destination.name}
            </h3>
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mt-1">
              <HiLocationMarker className="w-4 h-4 text-brand-primary flex-shrink-0" />
              <span className="text-sm font-para truncate">{destination.country}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg flex-shrink-0 ml-2">
            <HiStar className="w-4 h-4 text-brand-secondary" />
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{destination.rating}</span>
          </div>
        </div>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm font-para line-clamp-2 mb-6 flex-grow">
          {destination.description}
        </p>

        <Button 
          variant="outline" 
          className="w-full py-3 font-bold"
          onClick={() => onExplore(destination)}
        >
          Explore Destination
        </Button>
      </div>
    </Card>
  );
};

export default DestinationCard;
