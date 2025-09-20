
'use client';

import type { User, Photo, UserPlace, Comment, Journey } from './types';

// =================================================================================================
// Default Data - This is the fallback data used to initialize localStorage.
// =================================================================================================

const INITIAL_USERS: User[] = [
  {
    id: 1,
    name: 'Travel Explorer',
    handle: '@explorer',
    email: 'explorer@wanderlens.com',
    avatarUrl: 'https://picsum.photos/seed/user1/100/100',
    bio: 'Adventure seeker exploring the world one destination at a time. ✈️🌍',
  },
  {
    id: 2,
    name: 'Mountain Wanderer',
    handle: '@mountaineer',
    email: 'mountain@wanderlens.com',
    avatarUrl: 'https://picsum.photos/seed/user2/100/100',
    bio: 'Hiking enthusiast conquering peaks across continents. 🏔️🥾',
  },
  {
    id: 3,
    name: 'Beach Lover',
    handle: '@beachvibes',
    email: 'beach@wanderlens.com',
    avatarUrl: 'https://picsum.photos/seed/user3/100/100',
    bio: 'Sun, sand, and sea - living my best coastal life. 🏖️🌊',
  },
  {
    id: 4,
    name: 'Culture Curator',
    handle: '@culturalkid',
    email: 'culture@wanderlens.com',
    avatarUrl: 'https://picsum.photos/seed/user4/100/100',
    bio: 'Immersing myself in local cultures and hidden gems worldwide. 🏛️🎭',
  },
  {
    id: 5,
    name: 'Food Nomad',
    handle: '@foodnomad',
    email: 'food@wanderlens.com',
    avatarUrl: 'https://picsum.photos/seed/user5/100/100',
    bio: 'Tasting my way around the world, one dish at a time. 🍜🍕',
  },
];

const INITIAL_PHOTOS: Photo[] = [
  {
    id: 1,
    userId: 1,
    imageUrl: 'https://picsum.photos/seed/photo1/800/600',
    caption: 'Sunrise over the majestic Swiss Alps! Nothing beats waking up to this view after a challenging hike. The golden hour light perfectly illuminated the snow-capped peaks.',
    location: 'Swiss Alps, Switzerland',
    likes: 24,
    comments: [
      { 
        id: 1, 
        user: { id: 2, name: 'Mountain Wanderer', avatarUrl: 'https://picsum.photos/seed/user2/100/100' },
        text: 'Absolutely breathtaking! Which trail did you take?', 
        timestamp: '2 hours ago' 
      },
      { 
        id: 2, 
        user: { id: 3, name: 'Beach Lover', avatarUrl: 'https://picsum.photos/seed/user3/100/100' },
        text: 'This is pure magic! Adding Swiss Alps to my bucket list 📝', 
        timestamp: '1 hour ago' 
      },
    ],
    timestamp: '5 hours ago',
    transportDetails: 'Scenic train ride through Alpine routes',
    transportCost: 120,
    transportRating: 5,
    currency: 'CHF',
    hotelName: 'Mountain View Lodge',
    hotelCost: 180,
    hotelRating: 4,
    hotelDetails: 'Cozy chalet with panoramic mountain views',
  },
  {
    id: 2,
    userId: 2,
    imageUrl: 'https://picsum.photos/seed/photo2/800/600',
    caption: 'Lost in the vibrant streets of Tokyo! Every corner tells a story, from ancient temples to modern skyscrapers. The perfect blend of tradition and innovation.',
    location: 'Shibuya, Tokyo, Japan',
    likes: 18,
    comments: [
      { 
        id: 3, 
        user: { id: 1, name: 'Travel Explorer', avatarUrl: 'https://picsum.photos/seed/user1/100/100' },
        text: 'Tokyo is incredible! Did you try the street food?', 
        timestamp: '3 hours ago' 
      },
      { 
        id: 4, 
        user: { id: 4, name: 'Culture Curator', avatarUrl: 'https://picsum.photos/seed/user4/100/100' },
        text: 'The energy of Tokyo is unmatched! Great capture 📸', 
        timestamp: '2 hours ago' 
      },
      { 
        id: 5, 
        user: { id: 5, name: 'Food Nomad', avatarUrl: 'https://picsum.photos/seed/user5/100/100' },
        text: 'I miss Tokyo so much! Best ramen city in the world 🍜', 
        timestamp: '30 minutes ago' 
      },
    ],
    timestamp: '8 hours ago',
    restaurantName: 'Ichiran Ramen Shibuya',
    foodCost: 15,
    foodRating: 5,
    foodDetails: 'Best tonkotsu ramen in the city!',
    currency: 'JPY',
  },
  {
    id: 3,
    userId: 3,
    imageUrl: 'https://picsum.photos/seed/photo3/800/600',
    caption: 'Paradise found in the Maldives! Crystal clear waters, pristine beaches, and overwater bungalows. Sometimes you need to disconnect to truly reconnect.',
    location: 'Malé, Maldives',
    likes: 31,
    comments: [
      { 
        id: 6, 
        user: { id: 1, name: 'Travel Explorer', avatarUrl: 'https://picsum.photos/seed/user1/100/100' },
        text: 'Living the dream! How long are you staying?', 
        timestamp: '4 hours ago' 
      },
      { 
        id: 7, 
        user: { id: 2, name: 'Mountain Wanderer', avatarUrl: 'https://picsum.photos/seed/user2/100/100' },
        text: 'That water color is unreal! 💙', 
        timestamp: '3 hours ago' 
      },
    ],
    timestamp: '12 hours ago',
    hotelName: 'Overwater Villa Resort',
    hotelCost: 450,
    hotelRating: 5,
    hotelDetails: 'Luxury overwater villa with glass floor panels',
    currency: 'USD',
    attractionName: 'Coral Reef Snorkeling',
    entryFeeCost: 85,
  },
  {
    id: 4,
    userId: 4,
    imageUrl: 'https://picsum.photos/seed/photo4/800/600',
    caption: 'Exploring the ancient wonders of Petra! Walking through the narrow Siq and seeing the Treasury emerge is an unforgettable experience. History comes alive here.',
    location: 'Petra, Jordan',
    likes: 22,
    comments: [
      { 
        id: 8, 
        user: { id: 3, name: 'Beach Lover', avatarUrl: 'https://picsum.photos/seed/user3/100/100' },
        text: 'Petra is on my bucket list! How was the hike to the Monastery?', 
        timestamp: '2 hours ago' 
      },
      { 
        id: 9, 
        user: { id: 5, name: 'Food Nomad', avatarUrl: 'https://picsum.photos/seed/user5/100/100' },
        text: 'The craftsmanship is incredible! Ancient engineering at its finest', 
        timestamp: '1 hour ago' 
      },
    ],
    timestamp: '1 day ago',
    transportName: 'Desert Camel Trek',
    transportCost: 75,
    transportRating: 4,
    currency: 'JOD',
    attractionName: 'Petra Archaeological Park',
    entryFeeCost: 56,
  },
  {
    id: 5,
    userId: 5,
    imageUrl: 'https://picsum.photos/seed/photo5/800/600',
    caption: 'Pasta perfection in the heart of Rome! Nothing beats authentic carbonara made by Italian nonnas. Every bite tells a story of tradition passed down through generations.',
    location: 'Trastevere, Rome, Italy',
    likes: 19,
    comments: [
      { 
        id: 10, 
        user: { id: 1, name: 'Travel Explorer', avatarUrl: 'https://picsum.photos/seed/user1/100/100' },
        text: 'Making me hungry! What was the name of the restaurant?', 
        timestamp: '6 hours ago' 
      },
      { 
        id: 11, 
        user: { id: 2, name: 'Mountain Wanderer', avatarUrl: 'https://picsum.photos/seed/user2/100/100' },
        text: 'Italian food is just on another level! 🍝', 
        timestamp: '5 hours ago' 
      },
      { 
        id: 12, 
        user: { id: 4, name: 'Culture Curator', avatarUrl: 'https://picsum.photos/seed/user4/100/100' },
        text: 'Rome has my heart! The food, the history, everything!', 
        timestamp: '4 hours ago' 
      },
    ],
    timestamp: '1 day ago',
    restaurantName: 'Nonna Rosa Trattoria',
    foodCost: 18,
    foodRating: 5,
    foodDetails: 'Traditional carbonara with guanciale and pecorino',
    currency: 'EUR',
    transportName: 'Rome Metro',
    transportCost: 3,
  },
];

const INITIAL_JOURNEYS: Journey[] = [];

const INITIAL_PLACES: UserPlace[] = [];

// =================================================================================================
// Data Access Functions - These functions handle reading and writing to localStorage.
// They are designed to be client-side aware.
// =================================================================================================

/**
 * A utility function to safely get data from localStorage.
 * It handles server-side rendering by returning the initial data.
 * On the client-side, it initializes localStorage if it's empty.
 * @param key - The localStorage key.
 * @param initialData - The data to use if localStorage is empty or unavailable.
 * @returns The data from localStorage or the initial data.
 */
function getFromStorage<T>(key: string, initialData: T): T {
  if (typeof window === 'undefined') {
    return initialData;
  }
  try {
    const storedValue = localStorage.getItem(key);
    if (storedValue) {
      return JSON.parse(storedValue);
    }
    localStorage.setItem(key, JSON.stringify(initialData));
    return initialData;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return initialData;
  }
}

/**
 * A utility function to safely set data in localStorage.
 * It does nothing if called on the server.
 * @param key - The localStorage key.
 * @param data - The data to store.
 */
function setInStorage<T>(key: string, data: T) {
    if (typeof window !== 'undefined') {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error(`Error writing to localStorage key "${key}":`, error);
        }
    }
}


// Public Data Accessors
export async function getUsers(): Promise<User[]> {
    // Only return registered users, not fake initial users
    return await getRegisteredUsers();
}

export async function getRegisteredUsers(): Promise<User[]> {
    // Only return users that were actually registered, not the initial fake users
    const storedUsers = getFromStorage('registeredUserProfiles', []);
    return storedUsers;
}

export async function getUserById(id: number): Promise<User | undefined> {
    const users = await getRegisteredUsers();
    return users.find((user) => user.id === id);
}

export async function getCurrentUser(): Promise<User | null> {
  if (typeof window === 'undefined') {
    // This is a server-side call. We can't know the current user.
    return null;
  }
  try {
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
      const { id } = JSON.parse(storedUser);
      const registeredUsers = await getRegisteredUsers();
      const user = registeredUsers.find(u => u.id === id);
      if (user) return user;
    }
  } catch (error) {
    console.error("Could not access sessionStorage:", error);
  }

  // No authenticated user found
  return null;
}


export async function updateUser(userId: number, data: Partial<Omit<User, 'id' | 'email'>>): Promise<User> {
    const users = await getRegisteredUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        throw new Error('User not found');
    }
    const updatedUser = { ...users[userIndex], ...data };
    users[userIndex] = updatedUser;

    setInStorage('registeredUserProfiles', users);
    return updatedUser;
};

export async function getPhotos(): Promise<Photo[]> {
    // Only return photos from registered users, not fake initial photos
    const registeredUserPhotos = getFromStorage('registeredUserPhotos', []);
    return registeredUserPhotos;
}

export async function getPhotosByUserId(userId: number): Promise<Photo[]> {
    const photos = await getPhotos();
    return photos.filter((photo) => photo.userId === userId);
}


export async function getUserPlaces(): Promise<UserPlace[]> {
    return getFromStorage('user_places', INITIAL_PLACES);
}

export async function addPhoto(photoData: Omit<Photo, 'id' | 'likes' | 'comments' | 'timestamp'>): Promise<Photo> {
    const photos = await getPhotos();
    const newPhoto: Photo = {
        id: photos.length > 0 ? Math.max(...photos.map(p => p.id)) + 1 : 1,
        likes: 0,
        comments: [],
        timestamp: 'Just now',
        ...photoData,
    };
    const updatedPhotos = [newPhoto, ...photos];
    setInStorage('registeredUserPhotos', updatedPhotos);
    return newPhoto;
};

export async function deletePhoto(photoId: number, userId: number): Promise<void> {
  const photos = await getPhotos();
  const photoIndex = photos.findIndex((p) => p.id === photoId);

  if (photoIndex === -1) {
    throw new Error('Photo not found');
  }

  if (photos[photoIndex].userId !== userId) {
    throw new Error('You are not authorized to delete this post.');
  }

  const updatedPhotos = photos.filter(p => p.id !== photoId);
  setInStorage('registeredUserPhotos', updatedPhotos);
};

export async function addUserPlace(place: Omit<UserPlace, 'id'>): Promise<UserPlace> {
    const userPlaces = await getUserPlaces();
    const newPlace = { ...place, id: userPlaces.length + 1 };
    const updatedPlaces = [...userPlaces, newPlace];
    setInStorage('user_places', updatedPlaces);
    return newPlace;
};

export async function getJourneys(): Promise<Journey[]> {
    return getFromStorage('journeys', INITIAL_JOURNEYS);
}

export async function addJourney(journeyData: Omit<Journey, 'id'>): Promise<Journey> {
    const journeys = await getJourneys();
    const newJourney: Journey = {
        id: journeys.length > 0 ? Math.max(...journeys.map(j => j.id)) + 1 : 1,
        ...journeyData,
    };

    const updatedJourneys = [newJourney, ...journeys];
    setInStorage('journeys', updatedJourneys);
    return newJourney;
};

// Like/Unlike functionality
export async function toggleLike(photoId: number, userId: number): Promise<Photo> {
    const photos = await getPhotos();
    const photoIndex = photos.findIndex(p => p.id === photoId);
    
    if (photoIndex === -1) {
        throw new Error('Photo not found');
    }
    
    const photo = photos[photoIndex];
    const userLikes = getFromStorage<number[]>(`user_likes_${userId}`, []);
    
    if (userLikes.includes(photoId)) {
        // Unlike
        photo.likes -= 1;
        const updatedUserLikes = userLikes.filter(id => id !== photoId);
        setInStorage(`user_likes_${userId}`, updatedUserLikes);
    } else {
        // Like
        photo.likes += 1;
        const updatedUserLikes = [...userLikes, photoId];
        setInStorage(`user_likes_${userId}`, updatedUserLikes);
        
        // Add notification for photo owner (if not liking own post)
        if (photo.userId !== userId) {
            await addNotification(photo.userId, `${await getUserById(userId).then(u => u?.name)} liked your post`, 'like');
        }
    }
    
    photos[photoIndex] = photo;
    setInStorage('photos', photos);
    return photo;
}

export async function hasUserLiked(photoId: number, userId: number): Promise<boolean> {
    const userLikes = getFromStorage<number[]>(`user_likes_${userId}`, []);
    return userLikes.includes(photoId);
}

// Comment functionality
export async function addComment(photoId: number, userId: number, text: string): Promise<Comment> {
    const photos = await getPhotos();
    const photoIndex = photos.findIndex(p => p.id === photoId);
    
    if (photoIndex === -1) {
        throw new Error('Photo not found');
    }
    
    const user = await getUserById(userId);
    if (!user) {
        throw new Error('User not found');
    }
    
    const photo = photos[photoIndex];
    const newComment: Comment = {
        id: photo.comments.length > 0 ? Math.max(...photo.comments.map(c => c.id)) + 1 : 1,
        user: {
            id: user.id,
            name: user.name,
            avatarUrl: user.avatarUrl,
        },
        text,
        timestamp: 'Just now',
    };
    
    photo.comments.push(newComment);
    photos[photoIndex] = photo;
    setInStorage('photos', photos);
    
    // Add notification for photo owner (if not commenting on own post)
    if (photo.userId !== userId) {
        await addNotification(photo.userId, `${user.name} commented on your post: "${text.slice(0, 30)}${text.length > 30 ? '...' : ''}"`, 'comment');
    }
    
    return newComment;
}

// Notification system
export type Notification = {
    id: number;
    userId: number;
    message: string;
    type: 'like' | 'comment' | 'follow' | 'journey';
    timestamp: string;
    read: boolean;
};

export async function getNotifications(userId: number): Promise<Notification[]> {
    return getFromStorage<Notification[]>(`notifications_${userId}`, []);
}

export async function addNotification(userId: number, message: string, type: Notification['type']): Promise<Notification> {
    const notifications = await getNotifications(userId);
    const newNotification: Notification = {
        id: notifications.length > 0 ? Math.max(...notifications.map(n => n.id)) + 1 : 1,
        userId,
        message,
        type,
        timestamp: new Date().toISOString(),
        read: false,
    };
    
    const updatedNotifications = [newNotification, ...notifications];
    setInStorage(`notifications_${userId}`, updatedNotifications);
    return newNotification;
}

export async function markNotificationRead(userId: number, notificationId: number): Promise<void> {
    const notifications = await getNotifications(userId);
    const notificationIndex = notifications.findIndex(n => n.id === notificationId);
    
    if (notificationIndex !== -1) {
        notifications[notificationIndex].read = true;
        setInStorage(`notifications_${userId}`, notifications);
    }
}

export async function getUnreadNotificationCount(userId: number): Promise<number> {
    const notifications = await getNotifications(userId);
    return notifications.filter(n => !n.read).length;
}

// Journey management specific to user (private)
export async function getUserJourneys(userId: number): Promise<Journey[]> {
    const allJourneys = await getJourneys();
    return allJourneys.filter(journey => journey.userId === userId);
}

// Client-side form handlers
export async function handleCreatePost(formData: FormData, userId: number): Promise<{ newPost?: Photo; error?: string }> {
    const caption = formData.get('caption') as string;
    const location = formData.get('location') as string;
    const photoDataUri = formData.get('photoDataUri') as string;

    if (!photoDataUri || !caption || !location) {
        return { error: 'Photo, caption, and location are required.' };
    }

    try {
        const newPostData: Omit<Photo, 'id' | 'likes' | 'comments' | 'timestamp'> = {
            userId: userId,
            imageUrl: photoDataUri,
            caption,
            location,
            currency: (formData.get('currency') as string) || undefined,
            transportDetails: (formData.get('transportDetails') as string) || undefined,
            foodDetails: (formData.get('foodDetails') as string) || undefined,
            hotelDetails: (formData.get('hotelDetails') as string) || undefined,
            restaurantName: (formData.get('restaurantName') as string) || undefined,
            hotelName: (formData.get('hotelName') as string) || undefined,
            transportName: (formData.get('transportName') as string) || undefined,
            transportRating: Number(formData.get('transportRating')) || undefined,
            foodRating: Number(formData.get('foodRating')) || undefined,
            hotelRating: Number(formData.get('hotelRating')) || undefined,
            transportCost: parseFloat(formData.get('transportCost') as string) || undefined,
            foodCost: parseFloat(formData.get('foodCost') as string) || undefined,
            hotelCost: parseFloat(formData.get('hotelCost') as string) || undefined,
            attractionName: (formData.get('attractionName') as string) || undefined,
            entryFeeCost: parseFloat(formData.get('entryFeeCost') as string) || undefined,
        };
        
        const newPost = await addPhoto(newPostData);
        return { newPost };
    } catch (err: any) {
        return { error: err.message || 'Failed to create post. Please try again.' };
    }
}

export async function handleUpdateProfile(userId: number, name: string, handle: string, bio: string, avatarUrl?: string): Promise<{ success?: boolean; error?: string }> {
    if (!name || !handle) {
        return { error: 'Name and handle are required.' };
    }

    try {
        const userData: { name: string; handle: string; bio: string; avatarUrl?: string } = { name, handle, bio };
        if (avatarUrl) {
            userData.avatarUrl = avatarUrl;
        }
        await updateUser(userId, userData);
        return { success: true };
    } catch (e: any) {
        return { error: e.message };
    }
}

export async function handleCreateJourney(journeyData: Omit<Journey, 'id'>): Promise<{ success?: boolean; error?: string; message?: string }> {
    try {
        await addJourney(journeyData);
        return { success: true, message: "Journey created!" };
    } catch (error: any) {
        return { error: 'Failed to process journey data. ' + error.message };
    }
}

    
