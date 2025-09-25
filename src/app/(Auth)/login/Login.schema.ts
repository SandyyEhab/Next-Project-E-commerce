import * as zod from 'zod';

export const schema = zod.object({
  email: zod.string().nonempty("Email is required").email("Invalid email format"),
  password: zod.string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters")
});
