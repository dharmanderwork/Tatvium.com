import type { StaticImageData } from 'next/image';
import heroArchitectureImg from '@/src/assets/images/hero_architecture_1796449396948.jpg';
import aboutSculptureImg from '@/src/assets/images/about_sculpture_1796449396683.jpg';
import productRestaurantImg from '@/src/assets/images/product_restaurant_1796449397716.jpg';
import productEcommerceImg from '@/src/assets/images/product_ecommerce_1796449400486.jpg';
import productGymImg from '@/src/assets/images/product_gym_1796449399297.jpg';
import ctaWavesBackdropImg from '@/src/assets/images/cta_waves_backdrop_1796449400193.jpg';

export const MEDIA_ASSETS = {
  heroArchitecture: heroArchitectureImg,
  aboutSculpture: aboutSculptureImg,
  ctaWavesBackdrop: ctaWavesBackdropImg,
  products: {
    restaurant: productRestaurantImg,
    ecommerce: productEcommerceImg,
    gym: productGymImg,
  } satisfies Record<'restaurant' | 'ecommerce' | 'gym', StaticImageData>,
} as const;
