
'use server';

import {
  generateTravelItinerary,
  GenerateTravelItineraryInput,
} from '@/ai/flows/generate-travel-itinerary';
import {
  imageBasedLocationFinder,
  ImageBasedLocationFinderInput,
} from '@/ai/flows/image-based-location-finder';
import { translatePost, TranslatePostInput } from '@/ai/flows/translate-text';
import { revalidatePath } from 'next/cache';
// Removed client function imports - these will be handled client-side
import { DailyActivity, VisitedPlace, Photo, User } from './types';

export type ItineraryState = {
  itinerary?: string;
  error?: string;
};

export async function handleGenerateItinerary(
  prevState: ItineraryState,
  formData: FormData
): Promise<ItineraryState> {
  const destination = formData.get('destination') as string;
  const preferences = formData.get('preferences') as string;

  if (!destination || !preferences) {
    return { error: 'Please provide both a destination and your preferences.' };
  }

  try {
    const input: GenerateTravelItineraryInput = { destination, preferences };
    const result = await generateTravelItinerary(input);
    return { itinerary: result.itinerary };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Failed to generate itinerary.' };
  }
}

export type LocationState = {
  locationName?: string;
  confidence?: number;
  error?: string;
};

export async function handleFindLocation(
  prevState: LocationState,
  formData: FormData
): Promise<LocationState> {
  const photoDataUri = formData.get('photoDataUri') as string;

  if (!photoDataUri) {
    return { error: 'Please upload an image file.' };
  }

  try {
    const input: ImageBasedLocationFinderInput = { photoDataUri };
    const result = await imageBasedLocationFinder(input);
    return {
      locationName: result.locationName,
      confidence: result.confidence,
    };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Failed to identify location from image.' };
  }
}

export type TranslationState = {
    translatedCaption?: string;
    translatedTransportDetails?: string;
    translatedFoodDetails?: string;
    translatedHotelDetails?: string;
    error?: string;
};


export async function handleTranslatePost(
  input: TranslatePostInput
): Promise<TranslationState> {
  const { caption, targetLanguage } = input;

  if (!caption || !targetLanguage) {
    return { error: 'Caption and target language are required.' };
  }

  try {
    const result = await translatePost(input);
    return {
      translatedCaption: result.translatedCaption,
      translatedTransportDetails: result.translatedTransportDetails,
      translatedFoodDetails: result.translatedFoodDetails,
      translatedHotelDetails: result.translatedHotelDetails,
    };
  } catch (e: any)
{
    console.error('Translation action failed:', e);
    // Provide a more user-friendly error message
    if (e.message.includes('FETCH_ERROR') || e.message.includes('permission') || e.message.includes('CORS')) {
      return { error: 'There was a network issue preventing translation. Please try again later.' };
    }
    return { error: e.message || 'An unexpected error occurred during translation.' };
  }
}

export type CreateJourneyState = {
  message?: string;
  success?: boolean;
  error?: string;
  journeyData?: string;
};

export async function handleCreateJourney(
  prevState: CreateJourneyState,
  formData: FormData
): Promise<CreateJourneyState> {
  try {
    // Extract form data - all fields are now optional
    const destination = formData.get('destination') as string || '';
    const description = formData.get('description') as string || '';
    const startDate = formData.get('startDate') as string || '';
    const endDate = formData.get('endDate') as string || '';
    const transportType = formData.get('transportType') as string || '';
    const transportCost = formData.get('transportCost') as string || '';
    const transportCurrency = formData.get('transportCurrency') as string || 'USD';
    const hotelCost = formData.get('hotel-cost') as string || '';
    const hotelReview = formData.get('hotel-review') as string || '';
    const dailyActivitiesData = formData.get('dailyActivities') as string || '[]';

    // Create journey record
    const journeyData = {
      id: Date.now().toString(),
      destination,
      description,
      startDate,
      endDate,
      transportType,
      transportCost: transportCost ? parseFloat(transportCost) : 0,
      transportCurrency,
      hotelCost: hotelCost ? parseFloat(hotelCost) : 0,
      hotelReview,
      dailyActivities: JSON.parse(dailyActivitiesData),
      createdAt: new Date().toISOString(),
      authorId: formData.get('authorId') as string || '',
    };

    // Return journey data so client can store it
    return { 
      success: true,
      message: 'Journey created successfully!',
      journeyData: JSON.stringify(journeyData)
    };
  } catch (e: any) {
    console.error('Create journey failed:', e);
    return { error: e.message || 'Failed to create journey.' };
  }
}

// Helper function to read file as Data URL
async function readFileAsDataURL(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  return `data:${file.type};base64,${base64}`;
}


// This function has been moved to client-side - see client components

export type DeletePostState = {
  error?: string;
  success?: boolean;
};

// This function has been moved to client-side - see client components

export type UpdateProfileState = {
  error?: string;
  success?: boolean;
};

export async function handleUpdateProfile(
  prevState: UpdateProfileState,
  formData: FormData
): Promise<UpdateProfileState> {
  const userId = parseInt(formData.get('userId') as string);
  const name = formData.get('name') as string;
  const handle = formData.get('handle') as string;
  const bio = formData.get('bio') as string;
  const avatarDataUri = formData.get('avatarDataUri') as string;

  if (!name || !handle) {
    return { error: 'Name and handle are required.' };
  }

  try {
    // Since this is a server action but we need to work with localStorage,
    // we'll need to handle this differently. For now, return success
    // and let the client handle the actual update
    const updateData: Partial<User> = {
      name,
      handle,
      bio,
    };

    if (avatarDataUri) {
      updateData.avatarUrl = avatarDataUri;
    }

    // Signal that the update should be handled client-side
    return { 
      success: true,
      ...updateData as any // Pass the data back to the client
    };
  } catch (e: any) {
    console.error('Profile update failed:', e);
    return { error: e.message || 'Failed to update profile.' };
  }
}


// This function has been moved to client-side - see client components
