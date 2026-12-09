import { z } from "zod";
import {isAdultBirthDate,ADULT_REGISTRATION_MESSAGE} from '../../utils/registration-age';

import { MINIMUM_PASSWORD_LENGTH } from "../../constants/auth";
import { phoneSchema, plainText } from "../../utils/input-schemas";

export const emailSchema = z.string().trim().toLowerCase().email().max(320);
export const passwordSchema = z.string().min(MINIMUM_PASSWORD_LENGTH).max(72);

const optionalText = (maximum: number) => z.string().trim().min(1).max(maximum).nullable().optional();

export const profileFieldsSchema = z.object({
  name: plainText(2, 120).optional(),
  phoneNumber: phoneSchema.nullable().optional(),
  addressLine: optionalText(255),
  postalCode: optionalText(20),
  city: optionalText(100),
  state: optionalText(100),
  country: optionalText(100),
  gender: optionalText(30),
}).strict();

export const registrationSchema = z.object({
  name: plainText(2, 120),
  email: emailSchema,
  password: passwordSchema,
  phoneNumber: phoneSchema.optional(),
}).strict();

export const customerRegistrationSchema = registrationSchema.extend({
  phoneNumber: phoneSchema,
  dateOfBirth: z.string().refine(value=>isAdultBirthDate(value),ADULT_REGISTRATION_MESSAGE),
  gender: z.enum(["MALE", "FEMALE"]),
}).strict();

export const adminRegistrationSchema = registrationSchema.extend({
  currentPassword: z.string().min(1).max(72),
}).strict();

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(72),
}).strict();

export const confirmationSessionSchema=z.object({access_token:z.string().min(1).max(16384),refresh_token:z.string().min(1).max(4096)}).strict();

export const forgotPasswordSchema = z.object({ email: emailSchema }).strict();

export const verifyResetOtpSchema = z.object({
  email: emailSchema,
  otp: z.string().trim().regex(/^\d{6}$/, "Enter the six-digit code from your email"),
}).strict();

export const resetPasswordSchema = z.object({
  resetToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/, "A verified reset token is required"),
  newPassword: passwordSchema,
}).strict();

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(72),
  newPassword: passwordSchema,
}).strict().refine((value) => value.currentPassword !== value.newPassword, {
  message: "New password must be different from the current password",
  path: ["newPassword"],
});

export const updateOwnProfileSchema = profileFieldsSchema.refine(
  (value) => Object.keys(value).length > 0,
  { message: "At least one profile field is required" },
);
