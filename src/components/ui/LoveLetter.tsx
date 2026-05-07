"use client";

import { TypeAnimation } from "react-type-animation";

export default function LoveLetter() {
  return (
    <section className="py-32 px-6 flex justify-center">
      <div className="glass max-w-4xl rounded-3xl p-10">
        <h2 className="text-4xl font-bold mb-8 text-pink-400">
          A Letter From My Heart
        </h2>

        <TypeAnimation
          sequence={[
            `
I know I hurt you.
And if I could undo the moments that caused you pain,
I truly would.

You never deserved the sadness my actions gave you.

I am not here to force you to stay.
I am here to honestly tell you -
you are deeply loved.

You became the most beautiful part of my life.
And losing your smile feels like losing light itself.

I don’t promise perfection.
But I promise growth,
understanding,
patience,
and a love that chooses you every single day.
            `,
          ]}
          wrapper="p"
          speed={60}
          className="text-lg leading-9 text-gray-200 whitespace-pre-line"
        />
      </div>
    </section>
  );
}