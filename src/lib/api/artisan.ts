import type { Artisan } from "../types/artisan"

const sampleArtisans: Artisan[] = [
  {
    name: "Jamil Wasiu",
    occupation: "Carpenter",
    isVerified: true,
    location: "Ketu, Lagos",
    rating: 4.5,
    ratingText: "Top Rated",
    imageUrl: ""
  },
  {
    name: "Chinedu Obi",
    occupation: "Electrician",
    isVerified: true,
    location: "Ikeja, Lagos",
    rating: 4.8,
    ratingText: "Excellent",
    imageUrl: ""
  },
  {
    name: "Aminat Bello",
    occupation: "Plumber",
    isVerified: false,
    location: "Yaba, Lagos",
    rating: 4.2,
    ratingText: "Good",
    imageUrl: ""
  },
  {
    name: "Tunde Adebayo",
    occupation: "Tiler",
    isVerified: true,
    location: "Surulere, Lagos",
    rating: 4.7,
    ratingText: "Top Rated",
    imageUrl: ""
  },
  {
    name: "Nkem Okoye",
    occupation: "Painter",
    isVerified: true,
    location: "Lekki, Lagos",
    rating: 4.6,
    ratingText: "Excellent",
    imageUrl: ""
  },
  {
    name: "Rukayat Mohammed",
    occupation: "Welder",
    isVerified: false,
    location: "Agege, Lagos",
    rating: 4.0,
    ratingText: "Good",
    imageUrl: ""
  },
  {
    name: "Segun Afolabi",
    occupation: "HVAC Technician",
    isVerified: true,
    location: "Victoria Island, Lagos",
    rating: 4.9,
    ratingText: "Top Rated",
    imageUrl: ""
  },
  {
    name: "Amarachi Eze",
    occupation: "Make-Up Artist",
    isVerified: true,
    location: "Ajah, Lagos",
    rating: 4.7,
    ratingText: "Excellent",
    imageUrl: ""
  },
  {
    name: "Ibrahim Sule",
    occupation: "Mason/Bricklayer",
    isVerified: false,
    location: "Alimosho, Lagos",
    rating: 4.3,
    ratingText: "Good",
    imageUrl: ""
  },
  {
    name: "Funke Oladapo",
    occupation: "Interior Decorator",
    isVerified: true,
    location: "Magodo, Lagos",
    rating: 4.8,
    ratingText: "Top Rated",
    imageUrl: ""
  }
]

export const getMyArtisanProfiles = async () => {
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 5);             
};

export const getArtisansNearYou = async () => {
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 5);             
};

export const getTopRatedArtisans = async () => {
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 5);             
};

export const getSimilarResults_artisan = async () => {
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 5);             
};

export const getSimilarResultsSearch_artisan = async () => {
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 8);             
};

export const getArtisanReviews = async () =>{
          await new Promise(res => setTimeout(res, 1000));
  return "artisan reviews";  
}

export const getArtisanProfile = async () =>{
    await new Promise(res => setTimeout(res, 1000));
    return "artisan profile"
}

export const searchArtisans = async () =>{
  await new Promise(res => setTimeout(res, 1000));
  return sampleArtisans.slice(0, 5);     
}