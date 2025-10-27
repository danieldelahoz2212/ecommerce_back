import { check } from "express-validator";
import { validateResult } from "../helpers/validateHelper";

export const validateCreate = [
  check("name")
    .exists()
    .not()
    .isEmpty()
    .withMessage("El nombre es requerido"),
  check("email")
    .exists()
    .isEmail()
    .withMessage("El email no es válido"),
  check("password")
    .exists()
    .not()
    .isEmpty()
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres"),
  (req: any, res: any, next: any) => {
    validateResult(req, res, next);
  },
];
