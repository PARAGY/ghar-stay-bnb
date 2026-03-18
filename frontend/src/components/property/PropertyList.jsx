import { useState, useEffect } from 'react';
import axios from 'axios';
import PropertyCard from './PropertyCard';

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const { data } = await axios.get('/api/properties');
        // Filter out properties that are not approved yet (if needed, but seeder marks them as true)
        const approvedProperties = data.data.filter(p => p.isApproved);
        setProperties(approvedProperties);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-10 animate-pulse">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="aspect-[20/19] bg-gray-200 rounded-2xl w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-10">
      {properties.map((property, index) => (
        <PropertyCard key={property._id} property={property} index={index} />
      ))}
      {properties.length === 0 && (
        <div className="col-span-full text-center py-20">
          <h3 className="text-2xl font-bold text-gray-500">No properties found</h3>
          <p className="text-gray-400">Try adjusting your filters or search.</p>
        </div>
      )}
    </div>
  );
};

export default PropertyList;
