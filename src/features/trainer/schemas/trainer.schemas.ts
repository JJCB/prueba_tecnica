import * as yup from "yup";
import {
  DISTRICTS,
  FAVORITE_TYPES,
} from "../../../shared/constants/trainerOptions";

export const personalDataSchema = yup.object({
  fullName: yup.string().required("El nombre completo es obligatorio"),
  age: yup
    .number()
    .typeError("La edad debe ser un número")
    .required("La edad es obligatoria")
    .moreThan(10, "La edad debe ser mayor a 10 años")
    .max(100, "La edad máxima es 100 años"),
  email: yup
    .string()
    .required("El email es obligatorio")
    .email("Ingresa un email válido"),
});

export const preferencesSchema = yup.object({
  district: yup
    .string()
    .oneOf([...DISTRICTS], "Selecciona un distrito válido")
    .required("Selecciona un distrito"),
  favoriteType: yup
    .string()
    .oneOf([...FAVORITE_TYPES], "Selecciona un tipo válido")
    .required("Selecciona un tipo de Pokémon favorito"),
});
