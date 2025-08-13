import z from "zod";

const schema = z.object({
  email: z.email({ error: "Enter a valid email." }),
  password: z.string().min(1, {
    error: "Password is required field.",
  }),
});

export type SchemaType = z.infer<typeof schema>;
export type SchemaFieds = keyof SchemaType;

export { schema };
