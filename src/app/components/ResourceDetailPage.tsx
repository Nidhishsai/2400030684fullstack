import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { 
  Download, 
  Star, 
  Calendar, 
  User, 
  FileText, 
  Tag,
  ArrowLeft,
  MessageSquare
} from 'lucide-react';
import { mockResources } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';

export function ResourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const resource = mockResources.find((r) => r.id === id);
  
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  if (!resource) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Resource not found</h2>
        <Button onClick={() => navigate('/resources')}>Back to Resources</Button>
      </div>
    );
  }

  const handleSubmitReview = () => {
    // Mock submit - in real app, this would call an API
    console.log('Submitting review:', { rating, comment });
    setRating(0);
    setComment('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Cover Image */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <div className="aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden mb-4">
              <img
                src={resource.coverImage}
                alt={resource.title}
                className="w-full h-full object-cover"
              />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-3">
              <Download className="w-4 h-4 mr-2" />
              Download ({resource.fileSize})
            </Button>
            <Button variant="outline" className="w-full">
              <MessageSquare className="w-4 h-4 mr-2" />
              Give Feedback
            </Button>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title and Rating */}
          <div>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                  {resource.title}
                </h1>
                <p className="text-lg text-gray-600">by {resource.author}</p>
              </div>
              <Badge className="bg-blue-100 text-blue-700">
                {resource.category.replace('-', ' ')}
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= resource.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="font-semibold text-gray-900">
                  {resource.rating}
                </span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">
                {resource.reviews.length} reviews
              </span>
            </div>
          </div>

          <Separator />

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Published</p>
                <p className="font-medium text-gray-900">{resource.year}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Subject</p>
                <p className="font-medium text-gray-900">{resource.subject}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {resource.description}
            </p>
          </div>

          {/* Tags */}
          <div>
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Reviews Section */}
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">
              Reviews ({resource.reviews.length})
            </h2>

            {/* Write Review */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-medium text-gray-900 mb-4">Write a Review</h3>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Your Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 cursor-pointer transition-colors ${
                            star <= rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300 hover:text-yellow-400'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="Share your thoughts about this resource..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mb-4"
                  rows={4}
                />

                <Button onClick={handleSubmitReview} disabled={rating === 0}>
                  Submit Review
                </Button>
              </CardContent>
            </Card>

            {/* Existing Reviews */}
            <div className="space-y-4">
              {resource.reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium text-gray-900">{review.userName}</p>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
