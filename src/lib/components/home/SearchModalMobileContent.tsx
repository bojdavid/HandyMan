import { Search, X } from "lucide-react";

const SearchModalMobileContent = ({
  onClose,
  handleSearch,
}: {
  onClose: () => void;
  handleSearch: (e: any) => void;
}) => {
  const field = (label: string, placeholder: string, id: string) => {
    return (
      <fieldset className="flex flex-col">
        <label htmlFor="name">{label}</label>
        <input
          type="text"
          placeholder={placeholder}
          required
          className=" py-[14px] border-b border-border-color"
          name={id}
        />
      </fieldset>
    );
  };

  return (
    <div className="">
      <form
        action=""
        className="flex flex-col  gap-[30px] bg-white py-[40px] px-[24px] rounded-[24px] mx-[15px]"
        onSubmit={(e) => {
          handleSearch(e);
          onClose();
        }}
      >
        {field("Name", "Search artisan name", "name")}
        {field("Profession", "E.g carpenter, plumber", "profession")}
        <button className="w-full text-[14px] text-white bg-primary flex gap-[8px] justify-center items-center rounded-[100px] py-[13.5px]">
          Search
          <Search size={14} />
        </button>
      </form>
      <button
        onClick={onClose}
        className="h-[50px] w-[50px] bg-white text-primary flex justify-center items-center rounded-full mx-auto mt-[24px]"
      >
        <X />
      </button>
    </div>
  );
};

export default SearchModalMobileContent;
