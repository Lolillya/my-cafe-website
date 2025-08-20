import { Button } from '@/components/ui/button';
import coffeeCup from '@/assets/coffee-cup.png';
import { BagIcon, DownloadIcon } from '@/components/icons';

export const HeroSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container flex items-center flex-col">
        {/* MOBILE VIEW CONTAINER */}
        <div className="flex flex-col sm:hidden">
          <div className="grid grid-rows-2 grid-cols-2">
            <h1 className="self-end">Café Iriya</h1>
            <div className="w-full flex justify-center row-span-2">
              <img src={coffeeCup} alt="Coffee Cup" width={500} />
            </div>
            <p className="text-justify">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
          </div>

          <div className="flex gap-5">
            <Button variant="1" className="flex items-center gap-2">
              <DownloadIcon />
              <span>download app</span>
            </Button>
            <Button variant="2" className="flex items-center gap-2">
              <BagIcon />
              <span>shop coffee</span>
            </Button>
          </div>
        </div>

        <div className="hidden sm:flex items-center">
          <div className="w-full flex flex-col gap-10">
            <h1>Café Iriya</h1>
            <p className="text-justify">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>

            <div className="flex gap-5">
              <Button variant="1" className="flex items-center gap-2">
                <DownloadIcon />
                <span>download app</span>
              </Button>
              <Button variant="2" className="flex items-center gap-2">
                <BagIcon />
                <span>shop coffee</span>
              </Button>
            </div>
          </div>

          <div className="w-full flex justify-center">
            <img src={coffeeCup} alt="Coffee Cup" width={500} />
          </div>
        </div>
      </div>
    </section>
  );
};
