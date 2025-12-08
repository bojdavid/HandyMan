import { Search, MapPin } from "lucide-react";

const Hero = () => {
  const fieldset_Style = " flex flex-col max-w-[200px] w-full";
  const label_style = " text-[14px] mb-[14px]";
  return (
    <section className="mt-[50px] md:mt-[130px]">
      <h1 className="text-h1 text-center max-w-[733px] w-full mx-auto">
        Find Trusted Artisans Near You For Free
      </h1>
      {/* Search Bar for Desktop */}
      <form
        action=""
        className="flex flex-row justify-between mt-[80px] shadow-lg rounded-[1000px] max-w-[1102px] mx-auto py-[23px] px-[50px] max-sm:hidden"
      >
        <fieldset className={fieldset_Style}>
          <label htmlFor="name" className={label_style}>
            Name
          </label>
          <input type="text" placeholder="Search artisan name" name="name" />
        </fieldset>
        <fieldset className={fieldset_Style}>
          <label htmlFor="proffession" className={label_style}>
            Profession
          </label>
          <input
            type="text"
            placeholder="Search artisan name"
            name="proffession"
          />
        </fieldset>
        <fieldset className={fieldset_Style}>
          <label htmlFor="location" className={label_style}>
            Location
          </label>
          <input
            type="text"
            placeholder="Search artisan name"
            name="location"
          />
        </fieldset>
        <button
          className="bg-primary text-btn-text text-white rounded-[100px] py-[21px] px-[20px] flex gap-[8px]"
          type="submit"
        >
          Search <Search size={20} />
        </button>
      </form>

      {/* Search Bar For Mobile */}
      <button className="sm:hidden text-[16px] flex flex-row justify-between items-center mt-[50px] border-1 border-border-color rounded-[1000px] p-[20px] w-full">
        <p className="text-subtext-color text-sub">Search</p>
        <div className="bg-primary text-btn-text text-white rounded-full py-[11px] px-[14px] flex gap-[8px] ">
          <Search size={14} />
        </div>
      </button>

      <button className="text-primary border-1 border-border-color px-[24px] py-[17px] mx-auto flex items-center gap-[14px] mt-[24px] rounded-[1000px] shadow-xl max-sm:hidden ">
        <MapPin size={20} /> use your current location
      </button>
    </section>
  );
};

export default Hero;
