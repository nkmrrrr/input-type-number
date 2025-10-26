"use client";

import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const normalizeText = (value: string): string => {
  return value.replace(/[０-９．]/g, (s) => {
    return String.fromCharCode(s.charCodeAt(0) - 0xfee0);
  });
};

const NumberFromString = z
  .string()
  .regex(/^[+-]?\d*\.?\d+$/, { message: "数値を入力してください" })
  .transform(Number);

const schema = z.object({
  amount: z.coerce.number(),
});

type FormValues = z.infer<typeof schema>;

export default function Home() {
  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount: 0,
    },
    mode: "onChange",
  });

  const onSubmit = (data: FormValues) => {
    console.log("submitted", data.amount);
  };

  return (
    <main>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="amount"
          render={({ field }) => {
            return (
              <input
                id="amount"
                type="text"
                name={field.name}
                value={field.value}
                onChange={(event) => {
                  const txt = normalizeText(event.target.value);
                  console.log(txt);
                  if (!isNaN(Number(txt))) {
                    // MEMO: string 型 で 01 として渡ってきても Number 側にキャストすると 1 となる
                    field.onChange(Number(txt));
                  }
                }}
                ref={field.ref}
              />
            );
          }}
        />
        {errors.amount ? <p>{errors.amount.message}</p> : null}
        <p>現在の値: {getValues("amount")}</p>
        <button type="submit">送信</button>
      </form>
    </main>
  );
}
