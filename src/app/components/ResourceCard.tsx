import { Download, Eye, Star } from 'lucide-react';
import { Resource } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router';

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const navigate = useNavigate();

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'textbook':
        return 'bg-blue-100 text-blue-700';
      case 'research-paper':
        return 'bg-purple-100 text-purple-700';
      case 'study-guide':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'textbook':
        return 'Textbook';
      case 'research-paper':
        return 'Research Paper';
      case 'study-guide':
        return 'Study Guide';
      default:
        return category;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
        <img
          src={resource.coverImage}
          alt={resource.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <Badge className={getCategoryColor(resource.category)}>
            {getCategoryLabel(resource.category)}
          </Badge>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
          {resource.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-1">by {resource.author}</p>
        
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {resource.description}
        </p>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700">
              {resource.rating}
            </span>
          </div>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">{resource.year}</span>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">{resource.fileSize}</span>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/resource/${resource.id}`)}
          >
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
