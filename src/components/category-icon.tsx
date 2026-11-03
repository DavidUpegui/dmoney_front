import type { LucideIcon } from 'lucide-react-native';
import Apple from 'lucide-react-native/icons/apple';
import Baby from 'lucide-react-native/icons/baby';
import Banknote from 'lucide-react-native/icons/banknote';
import Bike from 'lucide-react-native/icons/bike';
import BookOpen from 'lucide-react-native/icons/book-open';
import Briefcase from 'lucide-react-native/icons/briefcase';
import Building from 'lucide-react-native/icons/building';
import Bus from 'lucide-react-native/icons/bus';
import Cake from 'lucide-react-native/icons/cake';
import Car from 'lucide-react-native/icons/car';
import Carrot from 'lucide-react-native/icons/carrot';
import Cat from 'lucide-react-native/icons/cat';
import CircleDollarSign from 'lucide-react-native/icons/circle-dollar-sign';
import Cloud from 'lucide-react-native/icons/cloud';
import Coffee from 'lucide-react-native/icons/coffee';
import CreditCard from 'lucide-react-native/icons/credit-card';
import Dog from 'lucide-react-native/icons/dog';
import Droplet from 'lucide-react-native/icons/droplet';
import Dumbbell from 'lucide-react-native/icons/dumbbell';
import Film from 'lucide-react-native/icons/film';
import Flame from 'lucide-react-native/icons/flame';
import Fuel from 'lucide-react-native/icons/fuel';
import Gamepad2 from 'lucide-react-native/icons/gamepad-2';
import Gift from 'lucide-react-native/icons/gift';
import Globe from 'lucide-react-native/icons/globe';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import Hammer from 'lucide-react-native/icons/hammer';
import HandCoins from 'lucide-react-native/icons/hand-coins';
import Headphones from 'lucide-react-native/icons/headphones';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import House from 'lucide-react-native/icons/house';
import Key from 'lucide-react-native/icons/key';
import Landmark from 'lucide-react-native/icons/landmark';
import Laptop from 'lucide-react-native/icons/laptop';
import Leaf from 'lucide-react-native/icons/leaf';
import Mail from 'lucide-react-native/icons/mail';
import Moon from 'lucide-react-native/icons/moon';
import Package from 'lucide-react-native/icons/package';
import Paintbrush from 'lucide-react-native/icons/paintbrush';
import Phone from 'lucide-react-native/icons/phone';
import PiggyBank from 'lucide-react-native/icons/piggy-bank';
import Pill from 'lucide-react-native/icons/pill';
import Pizza from 'lucide-react-native/icons/pizza';
import Plane from 'lucide-react-native/icons/plane';
import Receipt from 'lucide-react-native/icons/receipt';
import Scissors from 'lucide-react-native/icons/scissors';
import Shirt from 'lucide-react-native/icons/shirt';
import ShoppingBasket from 'lucide-react-native/icons/shopping-basket';
import ShoppingCart from 'lucide-react-native/icons/shopping-cart';
import Smartphone from 'lucide-react-native/icons/smartphone';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Star from 'lucide-react-native/icons/star';
import Stethoscope from 'lucide-react-native/icons/stethoscope';
import Sun from 'lucide-react-native/icons/sun';
import Tag from 'lucide-react-native/icons/tag';
import Ticket from 'lucide-react-native/icons/ticket';
import TrainFront from 'lucide-react-native/icons/train-front';
import TreePine from 'lucide-react-native/icons/tree-pine';
import TrendingUp from 'lucide-react-native/icons/trending-up';
import Truck from 'lucide-react-native/icons/truck';
import Umbrella from 'lucide-react-native/icons/umbrella';
import Users from 'lucide-react-native/icons/users';
import Utensils from 'lucide-react-native/icons/utensils';
import Wallet from 'lucide-react-native/icons/wallet';
import Wifi from 'lucide-react-native/icons/wifi';
import Wrench from 'lucide-react-native/icons/wrench';
import Zap from 'lucide-react-native/icons/zap';
import { StyleSheet, View } from 'react-native';

import { categoryColorHex, categoryColorTint } from '@/lib/category-colors';
import { useTheme } from '@/lib/theme';
import { radius } from '@/theme';

export type CategoryIconOption = {
  slug: string;
  label: string;
  keywords?: string;
  Icon: LucideIcon;
};

/**
 * Curated Lucide catalog. The back-end stores the slug as opaque text; anything
 * outside this list falls back to the default so old or unknown values still
 * render.
 */
export const CATEGORY_ICON_OPTIONS: readonly CategoryIconOption[] = [
  { slug: 'house', label: 'House', keywords: 'home', Icon: House },
  { slug: 'shopping-basket', label: 'Basket', keywords: 'groceries food', Icon: ShoppingBasket },
  { slug: 'shopping-cart', label: 'Cart', keywords: 'groceries shopping', Icon: ShoppingCart },
  { slug: 'utensils', label: 'Utensils', keywords: 'food dining restaurant', Icon: Utensils },
  { slug: 'coffee', label: 'Coffee', keywords: 'cafe drink', Icon: Coffee },
  { slug: 'carrot', label: 'Carrot', keywords: 'food vegetables', Icon: Carrot },
  { slug: 'apple', label: 'Apple', keywords: 'food fruit', Icon: Apple },
  { slug: 'pizza', label: 'Pizza', keywords: 'food takeout', Icon: Pizza },
  { slug: 'car', label: 'Car', keywords: 'vehicle transport', Icon: Car },
  { slug: 'bus', label: 'Bus', keywords: 'transport', Icon: Bus },
  { slug: 'train-front', label: 'Train', keywords: 'transport', Icon: TrainFront },
  { slug: 'plane', label: 'Plane', keywords: 'travel flight', Icon: Plane },
  { slug: 'fuel', label: 'Fuel', keywords: 'gas car', Icon: Fuel },
  { slug: 'bike', label: 'Bike', keywords: 'transport cycling', Icon: Bike },
  { slug: 'wallet', label: 'Wallet', keywords: 'money', Icon: Wallet },
  { slug: 'credit-card', label: 'Credit card', keywords: 'money payment', Icon: CreditCard },
  { slug: 'banknote', label: 'Banknote', keywords: 'cash money', Icon: Banknote },
  { slug: 'piggy-bank', label: 'Piggy bank', keywords: 'savings money', Icon: PiggyBank },
  { slug: 'receipt', label: 'Receipt', keywords: 'bill invoice', Icon: Receipt },
  { slug: 'briefcase', label: 'Briefcase', keywords: 'work business', Icon: Briefcase },
  { slug: 'laptop', label: 'Laptop', keywords: 'work computer', Icon: Laptop },
  { slug: 'smartphone', label: 'Phone', keywords: 'mobile', Icon: Smartphone },
  { slug: 'wifi', label: 'Wifi', keywords: 'internet', Icon: Wifi },
  { slug: 'zap', label: 'Zap', keywords: 'utilities electricity', Icon: Zap },
  { slug: 'droplet', label: 'Droplet', keywords: 'water utilities', Icon: Droplet },
  { slug: 'flame', label: 'Flame', keywords: 'gas utilities', Icon: Flame },
  { slug: 'heart-pulse', label: 'Health', keywords: 'health medical', Icon: HeartPulse },
  { slug: 'pill', label: 'Pill', keywords: 'health medicine', Icon: Pill },
  { slug: 'stethoscope', label: 'Stethoscope', keywords: 'health doctor', Icon: Stethoscope },
  { slug: 'dumbbell', label: 'Dumbbell', keywords: 'fitness gym', Icon: Dumbbell },
  { slug: 'graduation-cap', label: 'Education', keywords: 'school university', Icon: GraduationCap },
  { slug: 'book-open', label: 'Book', keywords: 'education reading', Icon: BookOpen },
  { slug: 'headphones', label: 'Headphones', keywords: 'music audio', Icon: Headphones },
  { slug: 'film', label: 'Film', keywords: 'movies entertainment', Icon: Film },
  { slug: 'gamepad-2', label: 'Gamepad', keywords: 'games entertainment', Icon: Gamepad2 },
  { slug: 'shirt', label: 'Shirt', keywords: 'clothes shopping', Icon: Shirt },
  { slug: 'scissors', label: 'Scissors', keywords: 'haircut personal care', Icon: Scissors },
  { slug: 'gift', label: 'Gift', keywords: 'presents', Icon: Gift },
  { slug: 'cake', label: 'Cake', keywords: 'birthday celebration', Icon: Cake },
  { slug: 'baby', label: 'Baby', keywords: 'children family', Icon: Baby },
  { slug: 'dog', label: 'Dog', keywords: 'pets', Icon: Dog },
  { slug: 'cat', label: 'Cat', keywords: 'pets', Icon: Cat },
  { slug: 'tree-pine', label: 'Tree', keywords: 'nature', Icon: TreePine },
  { slug: 'leaf', label: 'Leaf', keywords: 'nature garden', Icon: Leaf },
  { slug: 'sun', label: 'Sun', keywords: 'weather', Icon: Sun },
  { slug: 'moon', label: 'Moon', keywords: 'night', Icon: Moon },
  { slug: 'cloud', label: 'Cloud', keywords: 'weather', Icon: Cloud },
  { slug: 'umbrella', label: 'Umbrella', keywords: 'insurance rain', Icon: Umbrella },
  { slug: 'wrench', label: 'Wrench', keywords: 'repairs tools', Icon: Wrench },
  { slug: 'hammer', label: 'Hammer', keywords: 'repairs tools', Icon: Hammer },
  { slug: 'paintbrush', label: 'Paintbrush', keywords: 'home renovation', Icon: Paintbrush },
  { slug: 'package', label: 'Package', keywords: 'delivery parcel', Icon: Package },
  { slug: 'truck', label: 'Truck', keywords: 'delivery transport', Icon: Truck },
  { slug: 'building', label: 'Building', keywords: 'office rent', Icon: Building },
  { slug: 'key', label: 'Key', keywords: 'home rent', Icon: Key },
  { slug: 'phone', label: 'Call', keywords: 'phone', Icon: Phone },
  { slug: 'mail', label: 'Mail', keywords: 'email post', Icon: Mail },
  { slug: 'globe', label: 'Globe', keywords: 'travel internet', Icon: Globe },
  { slug: 'landmark', label: 'Landmark', keywords: 'bank government', Icon: Landmark },
  { slug: 'hand-coins', label: 'Coins', keywords: 'money income', Icon: HandCoins },
  { slug: 'trending-up', label: 'Trending up', keywords: 'investments', Icon: TrendingUp },
  { slug: 'circle-dollar-sign', label: 'Dollar', keywords: 'money', Icon: CircleDollarSign },
  { slug: 'ticket', label: 'Ticket', keywords: 'events travel', Icon: Ticket },
  { slug: 'users', label: 'Users', keywords: 'family people', Icon: Users },
  { slug: 'star', label: 'Star', keywords: 'favorite', Icon: Star },
  { slug: 'sparkles', label: 'Sparkles', keywords: 'other', Icon: Sparkles },
  { slug: 'tag', label: 'Tag', keywords: 'other default', Icon: Tag },
];

export const DEFAULT_CATEGORY_ICON = 'tag';

const BY_SLUG = new Map<string, CategoryIconOption>(
  CATEGORY_ICON_OPTIONS.map((option) => [option.slug, option]),
);

/** Resolves a Lucide slug, falling back to the default icon for null/unknown values. */
export function categoryIconOption(slug: string | null | undefined): CategoryIconOption {
  const match = slug != null ? BY_SLUG.get(slug) : undefined;
  return match ?? BY_SLUG.get(DEFAULT_CATEGORY_ICON)!;
}

export function categoryIconLabel(slug: string | null | undefined): string | null {
  if (slug == null) {
    return null;
  }
  return BY_SLUG.get(slug)?.label ?? null;
}

type CategoryIconProps = {
  icon: string | null | undefined;
  color: string | null | undefined;
  size?: number;
  testID?: string;
};

export function CategoryIcon({ icon, color, size = 18, testID }: CategoryIconProps) {
  const { scheme } = useTheme();
  const { Icon } = categoryIconOption(icon);

  return (
    <Icon testID={testID} size={size} color={categoryColorHex(color, scheme)} strokeWidth={2} />
  );
}

type CategoryIconTileProps = {
  icon: string | null | undefined;
  color: string | null | undefined;
  size?: number;
};

/** Square tinted tile used in the forms and as a preview of the appearance. */
export function CategoryIconTile({ icon, color, size = 22 }: CategoryIconTileProps) {
  const { scheme } = useTheme();

  return (
    <View style={[styles.tile, { backgroundColor: categoryColorTint(color, scheme) }]}>
      <CategoryIcon icon={icon} color={color} size={size} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
});
