import {
  DISTRICTS,
  FAVORITE_TYPES,
} from "../../../shared/constants/trainerOptions";

export type District = (typeof DISTRICTS)[number];
export type FavoriteType = (typeof FAVORITE_TYPES)[number];

export interface TrainerPersonalData {
  fullName: string;
  age: number;
  email: string;
}

export interface TrainerPreferences {
  district: District;
  favoriteType: FavoriteType;
}

export interface TrainerProfile
  extends TrainerPersonalData, TrainerPreferences {}

export enum stepTrainer {
  PERSONAL = "personal",
  PREFERENCES = "preferences",
}
