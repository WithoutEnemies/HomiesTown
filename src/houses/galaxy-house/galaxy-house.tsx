import type { HouseProps } from "@/types/house";

export function GalaxyHouse({ house, plot }: HouseProps) {
  return (
    <section className="min-h-[500px] rounded-2xl bg-[#090B20] p-8 text-center text-white">
      <p className="text-sm tracking-widest text-purple-400">
        YOUR JOURNEY BEGINS
      </p>

      <h1 className="mt-8 text-4xl font-bold text-amber-300">
        Welcome to my Galaxy
      </h1>

      <p className="mt-4 text-purple-200">
        A universe built from everything I love.
      </p>

      <p className="mt-8 text-sm text-gray-400">
        {house.owner} · {plot.street}, {plot.number}
      </p>
    </section>
  );
}
